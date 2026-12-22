// src/content/clinic.ts
var CLINIC = "Dr. Neeta's Homeo Health Care";
/** Source: header tagline on every page. */
var TAGLINE = "Our Mission of Compassion. Our Vision of Excellence.";
/**
* Source: home page "Patient's Testimonials", original wording with spelling fixes.
* Dr. K.R. Zanzrukiya's testimonial is left out: it describes stopping prescribed allopathic medicine
* (see docs/content-verification-required.md, section 5).
*/
var TESTIMONIALS_INTRO = "Our treatment always speaks louder than us. We have a large number of happy & satisfied patients.";
var TESTIMONIALS = [
	{
		name: "Kiya Chapaneri",
		location: "",
		quote: "My experience with Dr. Neeta's Homeo Healthcare has been wonderful. I had visited Dr. Neeta's Homeo Healthcare to increase immunity of my little daughter. The treatment given by them was very effective and no side effects. Thank you."
	},
	{
		name: "Dr. Chandrika Pandya (MD - Anaesthesia)",
		location: "Bhavnagar, Gujarat",
		quote: "My self Dr. Chandrika Pandya and my 2 daughters are on Homeopathic medicines since last 1 and 1/2 years. We all 3 have \"Bronchial Asthma\". My daughters also have milk protein allergy. So both have very frequent episodes of bronchitis and hospitalization at least twice in a month, so we were literally tired of this illness of my children. Then Dr. Mehul Gosai sir gave us guidance to consult Dr. Neeta Parmar madam & take homeopathic medicines as per her expert opinion after her consultation. So, we have started the medicines since last 1 and 1/2 years and after that, I would like to say that really health of all of us have improved drastically. Episodes decreased significantly and my both the daughters are now able to take tea and buttermilk which we have stopped since last 2 years. I am really thankful to Dr. Neeta mam whose medicines along with positive counseling with humane touch & thoughts booster helps us a lot to fight with this battle and finally we have won the battle and now all 3 of us are quite asymptomatic, and also special thanks to our pediatrician, whose guidance about homeopathic medicines helped us to come out from all these panic situations of chronic illness and frequent hospitalization. I express my best wishes to Neeta madam and her team and as an Anaesthetist, I would like to recommend more & more people who are suffering such frequently occurring, recurrent or chronic problems should trust on Homeopathy & meet Dr. Neeta Madam for her expert Homeopathic opinion and its management."
	},
	{
		name: "Mr. Rakesh Soni",
		location: "",
		quote: "I am suffering from neck pain from last 10 months. I tried various treatments but was not getting any relief. Then a friend suggested me Dr Neeta Parmar's homeo health care. I visited it and am undergoing treatment. Now I am feeling a lot better and almost cured. I had lost all the hopes but due to this treatment now I can enjoy my life as I was doing before. Thanks a lot, Dr Neeta Parmar's homeo health care and team."
	},
	{
		name: "Dr. K.R. Zanzrukiya",
		location: "Gujarat",
		quote: "આપની હોમયોપોથી ની દવા થી મારાં 15 વર્ષ થી સાંધા ના દુખાવા માં ઘણી રાહત થઈ છે. આપનો નિદાન કરવાનો અને વાત કરવાનો સ્વભાવ ખરેખર યોગ્ય છે, આભાર જય સ્વામિનારાયણ."
	},
	{
		name: "Mr. Ullas Rathod (MBA)",
		location: "",
		quote: "I had allergic problem like nasal congestion, cold and cough. I tried many doctors and medicines but didn't get any relief. Then I took Homoeopathic medicine from Dr. Neeta by consulting her. She treated me so well, my problem got resolved now. And I must say she is so experienced and humble, after her treatment I am feeling so well in my overall health. I strongly recommend her for effective Homoeopathic treatment."
	}
];
[
	1,
	2,
	3,
	4
].map((n) => ({
	src: `/gallery/consultation-${n}.webp`,
	alt: `Consultation room, photo ${n}`,
	width: 450,
	height: 300
})), [
	1,
	2,
	3,
	4
].map((n) => ({
	src: `/gallery/dispensing-${n}.webp`,
	alt: `Dispensing area, photo ${n}`,
	width: 1800,
	height: 1350
}));
/** Builds a Google Maps search link from the published address (no invented coordinates). */
var mapsLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export { mapsLink as a, TESTIMONIALS_INTRO as i, TAGLINE as n, TESTIMONIALS as r, CLINIC as t };
