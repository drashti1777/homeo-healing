import mongoose from "mongoose";
import { n as env } from "./env_16tagyNi.mjs";
// src/lib/db.ts
var globalCache = globalThis;
var cache = globalCache.__mongoose ??= {};
async function connectDb() {
	if (!process.env.MONGODB_URI) throw new Error("No database configured");
	if (cache.conn && cache.conn.connection.readyState === 1) return cache.conn;
	cache.promise ??= mongoose.connect(env().MONGODB_URI, {
		bufferCommands: false,
		serverSelectionTimeoutMS: 2e3,
		connectTimeoutMS: 2e3
	});
	try {
		cache.conn = await cache.promise;
	} catch (err) {
		cache.promise = void 0;
		cache.conn = void 0;
		throw err;
	}
	return cache.conn;
}
// src/lib/models.ts
var { Schema, model, models } = mongoose;
var opts = { timestamps: true };
function get(name, schema) {
	return models[name] ?? model(name, schema);
}
var seoFields = {
	seoTitle: {
		type: String,
		default: ""
	},
	seoDescription: {
		type: String,
		default: ""
	}
};
var imageFields = {
	image: {
		type: String,
		default: ""
	},
	imageAlt: {
		type: String,
		default: ""
	}
};
get("User", new Schema({
	email: {
		type: String,
		required: true,
		unique: true,
		lowercase: true,
		trim: true
	},
	name: {
		type: String,
		required: true
	},
	passwordHash: {
		type: String,
		required: true,
		select: false
	},
	role: {
		type: String,
		enum: [
			"admin",
			"editor",
			"staff"
		],
		default: "staff"
	}
}, opts));
var statusHistory = {
	type: [new Schema({
		status: String,
		at: Date,
		by: String,
		note: {
			type: String,
			default: ""
		}
	}, { _id: false })],
	default: []
};
get("Appointment", new Schema({
	/** Human-friendly reference shown to the patient, e.g. HH-261120-7K4Q. */
	reference: {
		type: String,
		unique: true,
		sparse: true
	},
	name: {
		type: String,
		required: true
	},
	phone: {
		type: String,
		required: true
	},
	email: {
		type: String,
		required: true
	},
	branch: {
		type: String,
		enum: ["bhavnagar", "ahmedabad"],
		default: "bhavnagar",
		index: true
	},
	preferredDate: {
		type: String,
		required: true
	},
	preferredTime: {
		type: String,
		enum: [
			"Morning",
			"Afternoon",
			"Evening"
		],
		required: true
	},
	consultationType: {
		type: String,
		enum: [
			"in-clinic",
			"online",
			"follow-up"
		],
		required: true
	},
	message: {
		type: String,
		default: ""
	},
	consent: {
		type: Boolean,
		required: true
	},
	/** sha256(email|phone|date) for duplicate-submission protection. */
	fingerprint: {
		type: String,
		index: true
	},
	status: {
		type: String,
		enum: [
			"pending",
			"contacted",
			"confirmed",
			"cancelled",
			"completed"
		],
		default: "pending",
		index: true
	},
	confirmedDate: {
		type: String,
		default: ""
	},
	confirmedTime: {
		type: String,
		default: ""
	},
	internalNote: {
		type: String,
		default: ""
	},
	statusHistory
}, opts));
get("ContactMessage", new Schema({
	name: {
		type: String,
		required: true
	},
	email: {
		type: String,
		required: true
	},
	phone: {
		type: String,
		default: ""
	},
	subject: {
		type: String,
		required: true
	},
	message: {
		type: String,
		required: true
	},
	consent: {
		type: Boolean,
		required: true
	},
	branch: {
		type: String,
		enum: [
			"bhavnagar",
			"ahmedabad",
			"either"
		],
		default: "either"
	},
	fingerprint: {
		type: String,
		index: true
	},
	status: {
		type: String,
		enum: [
			"new",
			"read",
			"replied",
			"archived"
		],
		default: "new",
		index: true
	},
	internalNote: {
		type: String,
		default: ""
	},
	statusHistory
}, opts));
get("GalleryImage", new Schema({
	src: {
		type: String,
		required: true
	},
	alt: {
		type: String,
		required: true
	},
	caption: {
		type: String,
		default: ""
	},
	category: {
		type: String,
		enum: [
			"doctor-profile",
			"clinic-interior",
			"clinic-environment",
			"medical-facilities",
			"events-activities"
		],
		required: true,
		index: true
	},
	width: {
		type: Number,
		default: 0
	},
	height: {
		type: Number,
		default: 0
	},
	order: {
		type: Number,
		default: 0
	},
	isPublished: {
		type: Boolean,
		default: true
	},
	/** Ownership/consent record, e.g. "Original clinic photo, migrated from gallery.php". */
	sourceNote: {
		type: String,
		default: ""
	},
	sourceUrl: {
		type: String,
		default: ""
	}
}, opts));
var Author = get("Author", new Schema({
	name: {
		type: String,
		required: true
	},
	slug: {
		type: String,
		required: true,
		unique: true
	},
	credentials: {
		type: String,
		default: ""
	},
	bio: {
		type: String,
		default: ""
	},
	photo: {
		type: String,
		default: ""
	},
	/** Medical reviewers can be selected as an article's reviewer. */
	isMedicalReviewer: {
		type: Boolean,
		default: false
	},
	isActive: {
		type: Boolean,
		default: true
	}
}, opts));
var Treatment = get("Treatment", new Schema({
	title: {
		type: String,
		required: true
	},
	slug: {
		type: String,
		required: true,
		unique: true
	},
	summary: {
		type: String,
		required: true
	},
	body: {
		type: String,
		required: true
	},
	highlights: {
		type: [String],
		default: []
	},
	/** Condition list, spelling corrected. */
	conditions: {
		type: [String],
		default: []
	},
	/** Verbatim title and condition text from drneetahomeohealing.com/treatment.php (migration record). */
	originalTitle: {
		type: String,
		default: ""
	},
	originalConditions: {
		type: String,
		default: ""
	},
	group: {
		type: String,
		enum: [
			"general",
			"life-stages",
			"mind",
			"body-systems",
			"specialist-care"
		],
		default: "body-systems",
		index: true
	},
	icon: {
		type: String,
		default: "leaf"
	},
	riskLevel: {
		type: String,
		enum: ["standard", "specialist"],
		default: "standard"
	},
	safetyNotice: {
		type: String,
		default: ""
	},
	...imageFields,
	order: {
		type: Number,
		default: 0
	},
	isFeatured: {
		type: Boolean,
		default: false
	},
	isPublished: {
		type: Boolean,
		default: true
	},
	...seoFields
}, opts));
var Condition = get("Condition", new Schema({
	title: {
		type: String,
		required: true
	},
	slug: {
		type: String,
		required: true,
		unique: true
	},
	summary: {
		type: String,
		required: true
	},
	body: {
		type: String,
		required: true
	},
	seeDoctorFirst: {
		type: String,
		required: true
	},
	relatedTreatments: {
		type: [String],
		default: []
	},
	order: {
		type: Number,
		default: 0
	},
	isPublished: {
		type: Boolean,
		default: true
	},
	...seoFields
}, opts));
var Article = get("Article", new Schema({
	title: {
		type: String,
		required: true
	},
	slug: {
		type: String,
		required: true,
		unique: true
	},
	excerpt: {
		type: String,
		required: true
	},
	body: {
		type: String,
		required: true
	},
	category: {
		type: String,
		default: "",
		index: true
	},
	tags: {
		type: [String],
		default: []
	},
	/** Legacy free-text author; new articles use authorSlug (Author collection). */
	author: {
		type: String,
		default: ""
	},
	authorSlug: {
		type: String,
		default: ""
	},
	reviewerSlug: {
		type: String,
		default: ""
	},
	reviewedAt: {
		type: String,
		default: ""
	},
	...imageFields,
	publishedAt: {
		type: String,
		default: ""
	},
	isPublished: {
		type: Boolean,
		default: false
	},
	...seoFields
}, opts));
var Testimonial = get("Testimonial", new Schema({
	name: {
		type: String,
		required: true
	},
	location: {
		type: String,
		default: ""
	},
	quote: {
		type: String,
		required: true
	},
	isVerified: {
		type: Boolean,
		default: false
	},
	consentGiven: {
		type: Boolean,
		default: false
	},
	verificationNote: {
		type: String,
		default: ""
	},
	isPublished: {
		type: Boolean,
		default: false
	}
}, opts));
var Faq = get("Faq", new Schema({
	question: {
		type: String,
		required: true
	},
	/** Stable anchor for deep links (/faq#slug) and related-question references. */
	slug: {
		type: String,
		required: true,
		unique: true
	},
	answer: {
		type: String,
		required: true
	},
	category: {
		type: String,
		enum: [
			"about-homeopathy",
			"medicines-safety",
			"evidence",
			"consultations"
		],
		default: "about-homeopathy",
		index: true
	},
	relatedSlugs: {
		type: [String],
		default: []
	},
	/** Migration record from drneetahomeohealing.com/faq.php. Never sent to the public site. */
	originalQuestion: {
		type: String,
		default: ""
	},
	originalAnswer: {
		type: String,
		default: ""
	},
	sourceUrl: {
		type: String,
		default: ""
	},
	/** Clinical review workflow. Never sent to the public site. */
	reviewStatus: {
		type: String,
		enum: [
			"pending-review",
			"clinically-reviewed",
			"original-unchanged"
		],
		default: "pending-review"
	},
	reviewNote: {
		type: String,
		default: ""
	},
	reviewedBy: {
		type: String,
		default: ""
	},
	reviewedAt: {
		type: String,
		default: ""
	},
	order: {
		type: Number,
		default: 0
	},
	isPublished: {
		type: Boolean,
		default: true
	}
}, opts));
var SeoPage = get("SeoPage", new Schema({
	path: {
		type: String,
		required: true,
		unique: true
	},
	title: {
		type: String,
		required: true
	},
	description: {
		type: String,
		required: true
	},
	ogImage: {
		type: String,
		default: ""
	},
	noIndex: {
		type: Boolean,
		default: false
	}
}, opts));
var Doctor = get("Doctor", new Schema({
	key: {
		type: String,
		default: "main",
		unique: true
	},
	name: {
		type: String,
		default: ""
	},
	title: {
		type: String,
		default: ""
	},
	bio: {
		type: String,
		default: ""
	},
	entries: {
		type: [new Schema({
			category: {
				type: String,
				enum: [
					"education",
					"certification",
					"experience",
					"teaching"
				],
				required: true
			},
			year: {
				type: String,
				default: ""
			},
			title: {
				type: String,
				required: true
			},
			institution: {
				type: String,
				default: ""
			},
			description: {
				type: String,
				default: ""
			},
			highlight: {
				type: Boolean,
				default: false
			}
		}, { _id: false })],
		default: []
	},
	mission: {
		type: String,
		default: ""
	},
	vision: {
		type: [String],
		default: []
	},
	approach: {
		type: [new Schema({
			title: {
				type: String,
				required: true
			},
			text: {
				type: String,
				default: ""
			}
		}, { _id: false })],
		default: []
	},
	registrationNumber: {
		type: String,
		default: ""
	},
	languages: {
		type: [String],
		default: []
	},
	photo: {
		type: String,
		default: ""
	},
	photoAlt: {
		type: String,
		default: ""
	},
	isPublished: {
		type: Boolean,
		default: false
	}
}, opts));
var Settings = get("Settings", new Schema({
	key: {
		type: String,
		default: "main",
		unique: true
	},
	clinicName: {
		type: String,
		default: "Dr. Neeta's Homeo Health Care"
	},
	phone: {
		type: String,
		default: ""
	},
	email: {
		type: String,
		default: ""
	},
	addressLine: {
		type: String,
		default: ""
	},
	otherAddresses: {
		type: [String],
		default: []
	},
	city: {
		type: String,
		default: ""
	},
	state: {
		type: String,
		default: ""
	},
	postalCode: {
		type: String,
		default: ""
	},
	country: {
		type: String,
		default: ""
	},
	mapUrl: {
		type: String,
		default: ""
	},
	openingHours: {
		type: [String],
		default: []
	},
	instagramUrl: {
		type: String,
		default: ""
	},
	facebookUrl: {
		type: String,
		default: ""
	},
	youtubeUrl: {
		type: String,
		default: ""
	},
	verifiedStats: {
		type: [String],
		default: []
	},
	/** Per-branch details. Hours are shown only when hoursVerified is true. */
	branches: {
		type: [new Schema({
			key: {
				type: String,
				enum: ["bhavnagar", "ahmedabad"],
				required: true
			},
			name: {
				type: String,
				default: ""
			},
			address: {
				type: String,
				default: ""
			},
			phone: {
				type: String,
				default: ""
			},
			mapEmbedUrl: {
				type: String,
				default: ""
			},
			mapLinkUrl: {
				type: String,
				default: ""
			},
			hours: {
				type: [String],
				default: []
			},
			hoursVerified: {
				type: Boolean,
				default: false
			}
		}, { _id: false })],
		default: []
	},
	/**
	* Payment integration stays disabled until every item below has been verified with the clinic's provider.
	* No credentials are stored here; gateway secrets belong in environment variables.
	*/
	payment: {
		enabled: {
			type: Boolean,
			default: false
		},
		provider: {
			type: String,
			default: ""
		},
		upiId: {
			type: String,
			default: ""
		},
		merchantVerified: {
			type: Boolean,
			default: false
		},
		amountAndPurposeVerified: {
			type: Boolean,
			default: false
		},
		callbacksVerified: {
			type: Boolean,
			default: false
		},
		notes: {
			type: String,
			default: ""
		}
	}
}, opts));
// src/content/fallback-data.ts
var DEFAULT_DOCTOR = {
	name: "Dr. Neeta Parmar",
	title: "Chief Homoeopathic Consultant",
	bio: "Dr. Neeta Parmar is the chief homoeopathic consultant at Dr. Neeta's Homeo Health Care, Bhavnagar, and at Homeo Health Care & Pharmacy, Ahmedabad.\n\nShe graduated from Swami Vivekananda Homoeopathic Medical College, Bhavnagar in 2011, and completed her post-graduation in Repertory at Ahmedabad Homeopathic Medical College (affiliated with Hemchandracharya North Gujarat University, Patan) in June 2016.\n\nSince July 2017 she has served as a teaching faculty member (HOD & Associate Professor) in the department of Homoeopathic Pharmacy at Shree Swaminarayan Homoeopathy Medical College, Kalol, Gujarat.",
	entries: [
		{
			category: "education",
			year: "2011",
			title: "Graduate",
			institution: "Swami Vivekananda Homoeopathic Medical College, Bhavnagar",
			description: "Graduated in 2011.",
			highlight: true
		},
		{
			category: "education",
			year: "2016",
			title: "Post-graduation in Repertory",
			institution: "Ahmedabad Homeopathic Medical College",
			description: "Affiliated with Hemchandracharya North Gujarat University, Patan (June 2016).",
			highlight: true
		},
		{
			category: "certification",
			year: "2016",
			title: "Certificate Course in Advance Homoeopathy",
			institution: "Maharashtra University of Health Sciences, Nashik",
			description: "Awarded Certificate course in Advance Homoeopathy.",
			highlight: false
		},
		{
			category: "certification",
			year: "2016",
			title: "Certificate of Master Course in Advance Homoeopathy",
			institution: "The Other Song – International Academy of Advanced Homoeopathy, Mumbai",
			description: "Training with Masters Of Homoeopathy.",
			highlight: false
		},
		{
			category: "certification",
			year: "2014",
			title: "PGCHM (Hospital & Healthcare Management)",
			institution: "New Delhi",
			description: "Post Graduate Certificate Course in Hospital and Healthcare Management.",
			highlight: false
		},
		{
			category: "experience",
			year: "Present",
			title: "Chief Homoeopathic Consultant",
			institution: "Dr. Neeta's Homeo Health Care, Bhavnagar & Ahmedabad",
			description: "Chief homoeopathic consultant at both branches.",
			highlight: true
		},
		{
			category: "experience",
			year: "2017",
			title: "Visiting Homoeopathic Consultant",
			institution: "Jivraj Mehta Hospital, Ahmedabad",
			description: "Visiting homoeopathic consultant.",
			highlight: false
		},
		{
			category: "teaching",
			year: "2017 – Present",
			title: "HOD & Associate Professor",
			institution: "Shree Swaminarayan Homoeopathy Medical College, Kalol",
			description: "Department of Homoeopathic Pharmacy.",
			highlight: true
		}
	],
	mission: "In homoeopathy, every person is an individual, a unique and whole being. Dr. Neeta aims to practise without bias, listening attentively to each patient and finding the most suitable remedy, the similimum, by understanding each case in a systematic way.",
	vision: ["To bring patients to the best possible state of health through careful homoeopathic care.", "To spread awareness of the homoeopathic system of medicine."],
	approach: [{
		title: "Individualized treatment",
		text: "Every case is studied according to its unique symptoms and constitutional background."
	}, {
		title: "Gentle healing",
		text: "Safe, natural and gentle medicines without adverse effects."
	}],
	registrationNumber: "",
	languages: [
		"Gujarati",
		"Hindi",
		"English"
	],
	photo: "/gallery/doc.webp",
	photoAlt: "Dr. Neeta Parmar",
	isPublished: true
};
var makeTreatment = (id, slug, title, group, icon, order, isFeatured, riskLevel, image, summary, conditions) => ({
	_id: id,
	slug,
	title,
	originalTitle: title,
	originalConditions: conditions.join(", "),
	conditions,
	group,
	icon,
	order,
	isFeatured,
	isPublished: true,
	riskLevel,
	image,
	imageAlt: title,
	summary,
	body: `## About ${title}\n\n${title} is one of the areas of interest listed by Dr. Neeta's Homeo Health Care. Our homoeopathic approach is individualised and complementary to your regular healthcare.\n\n## Conditions\n\n${conditions.map((c) => `- ${c}`).join("\n")}`,
	highlights: [],
	safetyNotice: "",
	seoTitle: `${title} | Dr. Neeta's Homeo Health Care`,
	seoDescription: summary,
	updatedAt: "2026-11-20T00:00:00.000Z"
});
var DEFAULT_TREATMENTS = [
	makeTreatment("t-01", "alcoholism", "Alcoholism", "mind", "wine", 1, false, "specialist", "/media/f9efb877bd1ad353746b8f39.webp", "Constitutional homeopathic support for cravings, nervous system balance and recovery.", [
		"Alcohol dependence support",
		"Cravings management",
		"Nervous exhaustion"
	]),
	makeTreatment("t-02", "oncology", "Oncology", "specialist-care", "ribbon", 2, false, "specialist", "/media/571b04a164d639187916a34b.webp", "Gentle complementary homeopathic support alongside qualified specialist oncology care.", [
		"Various types of malignancy",
		"Lymphoma",
		"Leukaemia"
	]),
	makeTreatment("t-03", "psychiatric", "Psychiatric", "mind", "brain", 3, false, "specialist", "/media/18271d3332ff09dbd77cbc9c.webp", "Area of interest including depression, anxiety, lack of confidence, OCD, schizophrenia and personality disorder.", [
		"Depression",
		"Anxiety",
		"Lack of confidence",
		"OCD",
		"Schizophrenia",
		"Personality disorder"
	]),
	makeTreatment("t-04", "pediatric", "Pediatric", "life-stages", "baby", 4, true, "specialist", "/media/20cbf21b00d8302965a86c87.webp", "Area of interest including delayed milestones, recurrent URTI and jaundice in children.", [
		"Delayed milestones (walking, talking etc.)",
		"Recurrent upper respiratory tract infection (URTI)",
		"Jaundice"
	]),
	makeTreatment("t-05", "skin-disease", "Skin Disease", "body-systems", "hand", 5, true, "specialist", "/media/0d16b84bc07341c83ac2fa91.webp", "Area of interest including psoriasis, allergy, urticaria, scabies, measles, ringworm, SLE and vasculitis.", [
		"Psoriasis",
		"Allergy",
		"Urticaria",
		"Scabies",
		"Measles",
		"Ringworm",
		"SLE",
		"Vasculitis"
	]),
	makeTreatment("t-06", "womens-health", "Women's Health", "life-stages", "venus", 6, true, "standard", "/media/25fceb75e93d33f94b123591.webp", "Area of interest including problems related to menses, PCOS, leucorrhoea, infection and fibroid.", [
		"Problems related to menses",
		"PCOS",
		"Leucorrhoea",
		"Infection",
		"Fibroid"
	]),
	makeTreatment("t-07", "during-pregnancy", "During Pregnancy", "life-stages", "pregnancy", 7, false, "specialist", "/media/78afd3788812f40394f9f855.webp", "Complementary homeopathic consultation alongside obstetric care for pregnancy-related health concerns.", [
		"Renal disease",
		"SLE",
		"Caroli disease",
		"Diabetes mellitus",
		"Thyroid disease",
		"Haematological disorder",
		"Infection (bacterial / viral / fungal)"
	]),
	makeTreatment("t-08", "geriatric", "Geriatric", "life-stages", "elderly", 8, false, "specialist", "/media/ed6b6f08e42643371d2afb77.webp", "Area of interest including depression, urinary incontinence, urethral obstruction and falls in older adults.", [
		"Depression",
		"Urinary incontinence",
		"Urethral obstruction",
		"Falls"
	]),
	makeTreatment("t-09", "respiratory-disease", "Respiratory Disease", "body-systems", "lungs", 9, true, "specialist", "/media/7ab81bd178b882a4e286e9f5.webp", "Area of interest including asthma, pneumonia, common cold, allergic rhinitis, pharyngitis and sinusitis.", [
		"Asthma",
		"Pneumonia",
		"Common cold",
		"Allergic rhinitis",
		"Pharyngitis",
		"Sinusitis"
	]),
	makeTreatment("t-10", "endocrine", "Endocrine", "body-systems", "endocrine", 10, true, "specialist", "/media/71e9860773717f8dfa9ff8be.webp", "Area of interest including thyroid gland disorder, obesity, Cushing's syndrome, Conn's syndrome, diabetes mellitus and osteoporosis.", [
		"Thyroid gland disorder",
		"Obesity",
		"Cushing's syndrome",
		"Conn's syndrome",
		"Diabetes mellitus",
		"Hyperprolactinaemia",
		"Hyperparathyroidism",
		"Osteoporosis"
	]),
	makeTreatment("t-11", "cardiac-disease", "Cardiac Disease", "specialist-care", "heart", 11, false, "specialist", "/media/5a72ee14f531e2e1c1a2bb99.webp", "Complementary consultation alongside cardiology care for cardiovascular and blood-related disorders.", [
		"Angina / chest pain",
		"Valvular heart disease",
		"Ischaemic heart disease",
		"Atherosclerosis",
		"Hypertension",
		"Blood-related disorders"
	]),
	makeTreatment("t-12", "neurological-problems", "Neurological Problems", "body-systems", "neuro", 12, false, "specialist", "/media/972b01a7c32303cea9a20f1a.webp", "Area of interest including epilepsy, headache, migraine, dementia and multiple sclerosis.", [
		"Epilepsy",
		"Headache",
		"Migraine",
		"Dementia",
		"Multiple sclerosis"
	]),
	makeTreatment("t-13", "kidney-and-urinary-tract", "Kidney & Urinary Tract", "specialist-care", "kidney", 13, false, "specialist", "/media/17625b0537318d0ed6bfcda6.webp", "Area of interest including nephrotic syndrome, renal tumours, renal and ureteric stones and nephropathy.", [
		"Nephrotic syndrome",
		"Renal tumours",
		"Renal and ureteric stones",
		"Nephropathy"
	]),
	makeTreatment("t-14", "disorder-of-joints-and-muscle", "Disorders of Joints & Muscles", "body-systems", "bone", 14, true, "standard", "/media/2a7d50d8c098b0c0fa6d2f1a.webp", "Area of interest including gout, sciatica, arthritis, osteoarthritis and spondylosis.", [
		"Gout",
		"Sciatica",
		"Arthritis",
		"Osteoarthritis",
		"Spondylosis"
	]),
	makeTreatment("t-15", "gi-system", "GI System", "body-systems", "gut", 15, false, "specialist", "/media/90dfea6cc8af3c27d4c4cd52.webp", "Area of interest including dysphagia, aphthous ulcer, diarrhoea, nausea, IBS, constipation, peptic ulcer, ulcerative colitis and Crohn's disease.", [
		"Dysphagia",
		"Aphthous ulcer",
		"Diarrhoea",
		"Nausea",
		"Irritable bowel syndrome",
		"Constipation",
		"Peptic ulcer",
		"GI bleeding",
		"Ulcerative colitis",
		"Ascites",
		"Crohn's disease"
	]),
	makeTreatment("t-16", "liver-spleen-gallbladder-pancreas", "Liver, Spleen, Gallbladder & Pancreas Disorders", "specialist-care", "liver", 16, false, "specialist", "/media/cfc54e8dce776834deadaf35.webp", "Area of interest including jaundice, hepatitis, ascites, cirrhosis, gallstone and pancreatitis.", [
		"Jaundice",
		"Hepatitis",
		"Ascites",
		"Cirrhosis",
		"Gallstone",
		"Pancreatitis"
	])
];
var DEFAULT_FAQS = [
	{
		_id: "faq-01",
		slug: "what-is-homeopathy",
		question: "What is homoeopathy?",
		category: "about-homeopathy",
		order: 1,
		isPublished: true,
		relatedSlugs: [
			"why-homeopathy",
			"who-is-a-homeopath",
			"what-are-homeopathic-medicines-made-of"
		],
		answer: "Homoeopathy is alternative medicine. - Founder: Samuel Hahnemann\n\nBased on principle \"similia similibus curentur\" / likes cure likes (means substance that cause symptoms of a disease in healthy people would cure similar symptoms in sick people)."
	},
	{
		_id: "faq-02",
		slug: "why-homeopathy",
		question: "Why Homoeopathy?",
		category: "about-homeopathy",
		order: 2,
		isPublished: true,
		relatedSlugs: ["what-is-homeopathy", "what-are-the-other-benefits-if-you-connect-to-us"],
		answer: "Homeopathic medicine have solution for every sort of disease conditions and for all age groups.\n\nNo side effects.\n\nEasy to take (sweet pills).\n\nYou can experience gentle and permanent cure with the help of homoeopathic medicine.\n\nHomoeopathic medicine always given after detailed analysis of personality and prescription based on totality of individual characteristics which would be more effective to get rid of your problems (physical/mental)."
	},
	{
		_id: "faq-03",
		slug: "what-are-the-other-benefits-if-you-connect-to-us",
		question: "What are the other benefits if you connect to us?",
		category: "consultations",
		order: 3,
		isPublished: true,
		relatedSlugs: ["why-homeopathy", "who-is-a-homeopath"],
		answer: "Homeopathic medicine boost up the immune system.\n\nExperience the changes in overall you as a person.\n\nEsp. in case of children Homoeopathic medicine will be helpful for overall growth/development.\n\nHomoeopathic medicine helps to absorb all necessary nutrients from their routine diet without adding up supplementation."
	},
	{
		_id: "faq-04",
		slug: "who-is-a-homeopath",
		question: "Who is a homeopath?",
		category: "consultations",
		order: 4,
		isPublished: true,
		relatedSlugs: ["what-is-homeopathy", "why-homeopathy"],
		answer: "A homeopath is a medical professional who is trained in homeopathy and specialises in providing natural remedies for a diseased person after considering their symptoms, personality, lifestyle, and hereditary factors. He treats diseases using minute doses of natural substances, based on homeopathic principles."
	},
	{
		_id: "faq-05",
		slug: "what-are-homeopathic-medicines-made-of",
		question: "What are homeopathic medicines made up of?",
		category: "medicines-safety",
		order: 5,
		isPublished: true,
		relatedSlugs: ["do-homeopathic-medicines-contain-steroids", "can-homeopathic-medicines-be-taken-with-other-medicines"],
		answer: "Homeopathic medicines are made up of highly diluted substances of natural origin such as plants (like arnica, red onion, belladonna, poison ivy, and stinging nettle), animals (like crushed bees), or minerals (like white arsenic). They are diluted with the help of alcohol, water, or sugar."
	},
	{
		_id: "faq-06",
		slug: "do-homeopathic-medicines-contain-steroids",
		question: "Do homeopathic medicines contain steroids?",
		category: "medicines-safety",
		order: 6,
		isPublished: true,
		relatedSlugs: ["what-are-homeopathic-medicines-made-of", "can-homeopathic-medicines-be-taken-with-other-medicines"],
		answer: "Homoeopathic medicines do not contain steroids as they are made from natural substances that are found around us. Steroids are known to produce many side-effects such as rise in blood pressure, weight gain, mood swings, weakened bones, etc. However, homeopathy cures a disease without any side-effects, which, in turn, provides evidence that it does not contain steroids."
	},
	{
		_id: "faq-07",
		slug: "can-homeopathic-medicines-be-taken-with-other-medicines",
		question: "Can homeopathic medicines be taken along with other medicines?",
		category: "medicines-safety",
		order: 7,
		isPublished: true,
		relatedSlugs: ["do-homeopathic-medicines-contain-steroids", "what-are-homeopathic-medicines-made-of"],
		answer: "It is safe to take homeopathic medicines along with other medicines as they are not known to cause any interaction with other conventional treatments. However, it is best to consult a homeopathic physician before taking any medicines."
	},
	{
		_id: "faq-08",
		slug: "is-homeopathy-scientifically-proven",
		question: "Is homeopathy scientifically proven?",
		category: "evidence",
		order: 8,
		isPublished: true,
		relatedSlugs: ["what-is-homeopathy", "why-homeopathy"],
		answer: "Research in homeopathy is a comparatively new field and hence, there are very less scientific reports stating the effectiveness of this mode of treatment. However, there are millions of people who are known to benefit from this alternative medicine."
	}
];
// src/lib/data.ts
/** Mongoose documents -> plain JSON-safe objects (ObjectId/Date become strings). */
function plain(doc) {
	return JSON.parse(JSON.stringify(doc));
}
var defaultSettings = {
	clinicName: "Dr. Neeta's Homeo Health Care",
	phone: "+91 81606 02060",
	email: "drneetahomeohealing@gmail.com",
	addressLine: "2nd Floor, Ratna Plaza Complex, R.T.O, Vithalwadi Road, Above R.K Travels, Opposite Madhav Complex, Shastrinagar",
	city: "Bhavnagar",
	state: "Gujarat",
	postalCode: "364001",
	country: "India",
	otherAddresses: ["32_FF, 1st Floor, 4D Square, Opposite IIT Engineering College, Near Visat Petrol Pump, Gandhinagar Highway, Motera, Ahmedabad, Gujarat"],
	mapUrl: "",
	openingHours: [],
	facebookUrl: "https://www.facebook.com/Dr-Neetss-Homeo-Health-Care-107686881068210",
	instagramUrl: "https://www.instagram.com/drneetahomeoheathcare/",
	youtubeUrl: "",
	verifiedStats: [],
	branches: []
};
async function getSettings() {
	try {
		await connectDb();
		const s = await Settings.findOne({ key: "main" }).lean();
		if (!s) return defaultSettings;
		const doc = {
			...defaultSettings,
			...plain(s)
		};
		if (!doc.facebookUrl) doc.facebookUrl = defaultSettings.facebookUrl;
		if (!doc.instagramUrl) doc.instagramUrl = defaultSettings.instagramUrl;
		if (!doc.phone) doc.phone = defaultSettings.phone;
		if (!doc.email) doc.email = defaultSettings.email;
		if (!doc.addressLine) doc.addressLine = defaultSettings.addressLine;
		if (!doc.otherAddresses?.length) doc.otherAddresses = defaultSettings.otherAddresses;
		if (doc.payment) doc.payment = {
			...doc.payment,
			notes: ""
		};
		return doc;
	} catch (err) {
		return defaultSettings;
	}
}
async function getTreatments(opts = {}) {
	try {
		await connectDb();
		const q = { isPublished: true };
		if (opts.featured) q.isFeatured = true;
		const items = plain(await Treatment.find(q).sort({
			order: 1,
			title: 1
		}).lean());
		if (items.length > 0) return items;
		return opts.featured ? DEFAULT_TREATMENTS.filter((t) => t.isFeatured) : DEFAULT_TREATMENTS;
	} catch (err) {
		return opts.featured ? DEFAULT_TREATMENTS.filter((t) => t.isFeatured) : DEFAULT_TREATMENTS;
	}
}
async function getTreatment(slug) {
	try {
		await connectDb();
		const d = await Treatment.findOne({
			slug,
			isPublished: true
		}).lean();
		if (d) return plain(d);
		return DEFAULT_TREATMENTS.find((t) => t.slug === slug) ?? null;
	} catch (err) {
		return DEFAULT_TREATMENTS.find((t) => t.slug === slug) ?? null;
	}
}
async function getConditions() {
	try {
		await connectDb();
		return plain(await Condition.find({ isPublished: true }).sort({
			order: 1,
			title: 1
		}).lean());
	} catch (err) {
		return [];
	}
}
async function getCondition(slug) {
	try {
		await connectDb();
		const d = await Condition.findOne({
			slug,
			isPublished: true
		}).lean();
		return d ? plain(d) : null;
	} catch (err) {
		return null;
	}
}
async function getArticles(limit = 0) {
	try {
		await connectDb();
		const q = Article.find({ isPublished: true }).sort({
			publishedAt: -1,
			createdAt: -1
		});
		return plain(await (limit ? q.limit(limit) : q).lean());
	} catch (err) {
		return [];
	}
}
var escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Paginated, filterable article listing for /blog. Search uses an escaped regex (no user regex injection). */
async function searchArticles(opts) {
	try {
		await connectDb();
		const perPage = Math.min(Math.max(opts.perPage ?? 9, 1), 24);
		const filter = { isPublished: true };
		if (opts.category) filter.category = opts.category;
		const q = (opts.q ?? "").trim().slice(0, 80);
		if (q) {
			const re = new RegExp(escapeRegex(q), "i");
			filter.$or = [
				{ title: re },
				{ excerpt: re },
				{ body: re },
				{ tags: re }
			];
		}
		const total = await Article.countDocuments(filter);
		const pages = Math.max(1, Math.ceil(total / perPage));
		const page = Math.min(Math.max(opts.page ?? 1, 1), pages);
		return {
			items: plain(await Article.find(filter).select("-body").sort({
				publishedAt: -1,
				createdAt: -1
			}).skip((page - 1) * perPage).limit(perPage).lean()),
			total,
			page,
			pages
		};
	} catch (err) {
		return {
			items: [],
			total: 0,
			page: 1,
			pages: 1
		};
	}
}
async function getArticle(slug) {
	try {
		await connectDb();
		const d = await Article.findOne({
			slug,
			isPublished: true
		}).lean();
		return d ? plain(d) : null;
	} catch (err) {
		return null;
	}
}
async function getRelatedArticles(a, limit = 3) {
	try {
		await connectDb();
		return plain(await Article.find({
			isPublished: true,
			slug: { $ne: a.slug },
			$or: [{ category: a.category }, { tags: { $in: a.tags ?? [] } }]
		}).select("-body").sort({ publishedAt: -1 }).limit(limit).lean());
	} catch (err) {
		return [];
	}
}
async function getAuthors() {
	try {
		await connectDb();
		return plain(await Author.find({ isActive: true }).sort({ name: 1 }).lean());
	} catch (err) {
		return [];
	}
}
/** Branches configured in Settings, falling back to the legacy address fields. Hours are hidden unless verified. */
function branchesFrom(s) {
	if (s.branches?.length) return s.branches.map((b) => ({
		...b,
		hours: b.hoursVerified ? b.hours : []
	}));
	const bhav = [
		s.addressLine,
		s.city,
		s.state
	].filter(Boolean).join(", ");
	return [...bhav ? [{
		key: "bhavnagar",
		name: s.clinicName,
		address: bhav,
		phone: s.phone,
		mapEmbedUrl: "",
		mapLinkUrl: "",
		hours: [],
		hoursVerified: false
	}] : [], ...s.otherAddresses.map((a) => ({
		key: "ahmedabad",
		name: "Homeo Health Care & Pharmacy",
		address: a,
		phone: s.phone,
		mapEmbedUrl: "",
		mapLinkUrl: "",
		hours: [],
		hoursVerified: false
	}))];
}
/** Only testimonials that are published, verified AND have recorded patient consent are ever shown. */
async function getTestimonials() {
	try {
		await connectDb();
		return plain(await Testimonial.find({
			isPublished: true,
			isVerified: true,
			consentGiven: true
		}).sort({ createdAt: -1 }).lean());
	} catch (err) {
		return [];
	}
}
async function getFaqs() {
	try {
		await connectDb();
		const items = plain(await Faq.find({ isPublished: true }).select("question slug answer category relatedSlugs order isPublished").sort({
			order: 1,
			createdAt: 1
		}).lean());
		if (items.length > 0) return items;
		return DEFAULT_FAQS;
	} catch (err) {
		return DEFAULT_FAQS;
	}
}
async function getDoctor() {
	try {
		await connectDb();
		const d = await Doctor.findOne({ key: "main" }).lean();
		if (!d) return DEFAULT_DOCTOR;
		const raw = plain(d);
		const doc = {
			name: "",
			title: "",
			bio: "",
			registrationNumber: "",
			photo: "",
			photoAlt: "",
			mission: "",
			isPublished: false,
			...raw,
			entries: raw.entries?.length ? raw.entries : DEFAULT_DOCTOR.entries,
			vision: raw.vision?.length ? raw.vision : DEFAULT_DOCTOR.vision,
			approach: raw.approach?.length ? raw.approach : DEFAULT_DOCTOR.approach,
			languages: raw.languages?.length ? raw.languages : DEFAULT_DOCTOR.languages
		};
		return doc.isPublished && doc.name ? doc : DEFAULT_DOCTOR;
	} catch (err) {
		return DEFAULT_DOCTOR;
	}
}
async function getSeoPage(path) {
	try {
		await connectDb();
		const d = await SeoPage.findOne({ path }).lean();
		return d ? plain(d) : null;
	} catch (err) {
		return null;
	}
}
export { getAuthors as a, getDoctor as c, getSeoPage as d, getSettings as f, searchArticles as g, getTreatments as h, getArticles as i, getFaqs as l, getTreatment as m, defaultSettings as n, getCondition as o, getTestimonials as p, getArticle as r, getConditions as s, branchesFrom as t, getRelatedArticles as u };
