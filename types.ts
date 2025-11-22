export interface SceneData {
  version: string;
  prompt: {
    description: string;
    character: {
      name: string;
      appearance: string;
    };
    dialog: {
      text: string;
      tone: string;
    };
    style: {
      camera: string;
      lighting: string;
      color_grade: string;
    };
    motion: {
      camera_movement: string;
    };
  };
}

// Initial empty state matching the user's request structure
export const INITIAL_SCENE_DATA: SceneData = {
  version: "1.0",
  prompt: {
    description: "",
    character: {
      name: "",
      appearance: ""
    },
    dialog: {
      text: "",
      tone: ""
    },
    style: {
      camera: "smooth motion",
      lighting: "cinematic soft",
      color_grade: "teal-orange"
    },
    motion: {
      camera_movement: "slow pan"
    }
  }
};