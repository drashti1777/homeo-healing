import { Activity, Baby, Bean, Bone, Brain, Droplets, FlaskConical, Hand, HeartPulse, Leaf, PersonStanding, Ribbon, Soup, Stethoscope, Venus, Wind, Wine, Zap } from "lucide-react";
import { jsx } from "react/jsx-runtime";
// src/components/TreatmentIcon.tsx
var ICONS = {
	leaf: Leaf,
	wine: Wine,
	ribbon: Ribbon,
	brain: Brain,
	baby: Baby,
	hand: Hand,
	venus: Venus,
	pregnancy: Activity,
	elderly: PersonStanding,
	lungs: Wind,
	endocrine: FlaskConical,
	heart: HeartPulse,
	neuro: Zap,
	kidney: Bean,
	bone: Bone,
	gut: Soup,
	liver: Droplets,
	stethoscope: Stethoscope
};
function TreatmentIcon({ name, className = "size-6" }) {
	const Icon = ICONS[name] ?? Leaf;
	return /* @__PURE__ */ jsx(Icon, {
		className,
		"aria-hidden": "true"
	});
}
export { TreatmentIcon as t };
