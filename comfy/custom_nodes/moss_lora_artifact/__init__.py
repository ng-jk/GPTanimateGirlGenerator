from pathlib import Path
from uuid import uuid4

import folder_paths
from safetensors.torch import save_file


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


NODE_CLASS_MAPPINGS = {"MossSaveLoRAArtifact": MossSaveLoRAArtifact}
NODE_DISPLAY_NAME_MAPPINGS = {"MossSaveLoRAArtifact": "Export MOSS LoRA Artifact"}
