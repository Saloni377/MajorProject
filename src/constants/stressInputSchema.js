export const stressInputSchema = [
	{
		key: "anxiety_level",
		label: "Anxiety level",
		description: "Current anxiety level on a 0 to 5 scale.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "self_esteem",
		label: "Self esteem",
		description: "Self esteem score on a 0 to 5 scale.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "mental_health_history",
		label: "Mental health history",
		description: "Prior mental health history coded from 0 to 5.",
		placeholder: "1",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "1"
	},
	{
		key: "depression",
		label: "Depression",
		description: "Depression level on a 0 to 5 scale.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "headache",
		label: "Headache",
		description: "Headache intensity from 0 to 5.",
		placeholder: "1",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "1"
	},
	{
		key: "blood_pressure",
		label: "Blood pressure",
		description: "Blood pressure severity on a 0 to 5 scale.",
		placeholder: "2",
		min: 1,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "sleep_quality",
		label: "Sleep quality",
		description: "Sleep quality score from 0 to 5.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "breathing_problem",
		label: "Breathing problem",
		description: "Breathing difficulty level from 0 to 5.",
		placeholder: "1",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "1"
	},
	{
		key: "noise_level",
		label: "Noise level",
		description: "Environmental noise level from 0 to 5.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "living_conditions",
		label: "Living conditions",
		description: "Living conditions score from 0 to 5.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "safety",
		label: "Safety",
		description: "Safety perception score from 0 to 5.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "basic_needs",
		label: "Basic needs",
		description: "Basic needs satisfaction score from 0 to 5.",
		placeholder: "4",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "4"
	},
	{
		key: "academic_performance",
		label: "Academic performance",
		description: "Academic performance score from 0 to 5.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "study_load",
		label: "Study load",
		description: "Study load score from 0 to 5.",
		placeholder: "4",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "4"
	},
	{
		key: "teacher_student_relationship",
		label: "Teacher student relationship",
		description: "Teacher relationship quality from 0 to 5.",
		placeholder: "3",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "3"
	},
	{
		key: "future_career_concerns",
		label: "Future career concerns",
		description: "Career concern level from 0 to 5.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "social_support",
		label: "Social support",
		description: "Social support level from 0 to 5.",
		placeholder: "4",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "4"
	},
	{
		key: "peer_pressure",
		label: "Peer pressure",
		description: "Peer pressure level from 0 to 5.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "extracurricular_activities",
		label: "Extracurricular activities",
		description: "Extracurricular load or involvement from 0 to 5.",
		placeholder: "2",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "2"
	},
	{
		key: "bullying",
		label: "Bullying",
		description: "Bullying exposure level from 0 to 5.",
		placeholder: "0",
		min: 0,
		max: 5,
		step: 1,
		defaultValue: "0"
	}
];

export function createDefaultStressInputs() {
	return stressInputSchema.reduce((accumulator, field) => {
		accumulator[field.key] = field.defaultValue;
		return accumulator;
	}, {});
}

export function createEmptyStressInputs() {
	return stressInputSchema.reduce((accumulator, field) => {
		accumulator[field.key] = "";
		return accumulator;
	}, {});
}
