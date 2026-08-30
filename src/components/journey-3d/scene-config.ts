import type { InstallStage } from '../../data/catalogue';

export type JourneyStageId = InstallStage;
export type Vec3 = [number, number, number];

export const JOURNEY_STAGES: Array<{ id: JourneyStageId; label: string; note: string }> = [
  { id: 'before_arrival', label: 'Before arrival', note: 'Set yourself up early' },
  { id: 'first_day', label: 'First day', note: 'Get moving straight away' },
  { id: 'first_week', label: 'First week', note: 'Sort the practical stuff' },
  { id: 'when_needed', label: 'When needed', note: 'Keep these in your back pocket' },
];

export const SYDNEY_STAGE_CONFIG: Record<JourneyStageId, {
  position: Vec3;
  camera: Vec3;
  target: Vec3;
  character: Vec3;
  colour: string;
}> = {
  before_arrival: {
    position: [-3.8, 0.15, 1.9], camera: [5.9, 5.1, 8.2], target: [-3.05, 0.25, 1.35], character: [-3.3, 0.25, 1.7], colour: '#3b82f6',
  },
  first_day: {
    position: [-0.6, 0.15, -1.5], camera: [4.9, 5.15, 7.8], target: [-0.65, 0.45, -1.35], character: [-0.5, 0.25, -1.1], colour: '#0f6b78',
  },
  first_week: {
    position: [2.7, 0.15, -0.8], camera: [7.0, 5.5, 7.1], target: [2.45, 0.32, -0.5], character: [2.4, 0.25, -0.4], colour: '#c27803',
  },
  when_needed: {
    position: [3.1, 0.15, 2.3], camera: [7.5, 5.7, 8.8], target: [2.8, 0.15, 2.15], character: [2.8, 0.25, 1.8], colour: '#6b7280',
  },
};

export const OVERVIEW_CAMERA = {
  camera: [7.75, 7.1, 10.2] as Vec3,
  target: [0, 0.1, 0] as Vec3,
};

export const STAGE_INDEX: Record<JourneyStageId, number> = {
  before_arrival: 0,
  first_day: 1,
  first_week: 2,
  when_needed: 3,
};
