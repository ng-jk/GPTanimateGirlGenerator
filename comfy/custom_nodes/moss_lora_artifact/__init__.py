from pathlib import Path
from uuid import uuid4

import folder_paths
from comfy.cli_args import args
from comfy_extras.nodes_train import TrainLoraNode
from safetensors.torch import save_file


class MossTrainLoRA(TrainLoraNode):
    @classmethod
    def define_schema(cls):
        schema = super().define_schema()
        schema.node_id = "MossTrainLoRA"
        schema.display_name = "Train MOSS LoRA"
        return schema

    @classmethod
    def execute(cls, **inputs):
        # AIMDO's inference allocation graph cannot capture this training forward.
        compiler_was_disabled = args.disable_comfy_compiler
        args.disable_comfy_compiler = True
        try:
            return super().execute(**inputs)
        finally:
            args.disable_comfy_compiler = compiler_was_disabled


class MossSaveLoRAArtifact:
    """Commit an actual safetensors file as a file output from the worker."""

    @classmethod
    def INPUT_TYPES(cls):
        return {"required": {"lora": ("LORA_MODEL",), "steps": ("INT", {"forceInput": True})}}

    RETURN_TYPES = ()
    FUNCTION = "save"
    CATEGORY = "model/training"
    OUTPUT_NODE = True

    def save(self, lora, steps):
        if not lora or steps < 1:
            raise ValueError("Training did not return any LoRA weights.")

        filename = f"moss-lora-{steps}-steps-{uuid4().hex}.safetensors"
        path = Path(folder_paths.get_output_directory()) / filename
        weights = {name: tensor.detach().cpu().contiguous() for name, tensor in lora.items()}
        save_file(weights, str(path), metadata={"training_steps": str(steps)})
        return {"ui": {"files": [{"filename": filename, "subfolder": "", "type": "output"}]}}


NODE_CLASS_MAPPINGS = {
    "MossTrainLoRA": MossTrainLoRA,
    "MossSaveLoRAArtifact": MossSaveLoRAArtifact,
}
NODE_DISPLAY_NAME_MAPPINGS = {"MossSaveLoRAArtifact": "Export MOSS LoRA Artifact"}
