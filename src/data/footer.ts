export interface FooterLink {
	label: string;
	href: string;
	category?: string;
}

export interface FooterPhoneGroup {
	label: string;
	numbers: { display: string; tel: string }[];
}

export const footerInfo = {
	collegeName: 'S.S.D.P.C. Girls (P.G.) College',
	address:
		'S.S.D.P.C. Girls (P.G.) College, Vidya Puri Road, Opp. Nehru Stadium, Roorkee (Haridwar), Uttarakhand – 247667',
	phoneGroups: [
		{
			label: 'Office / Reception',
			numbers: [
				{ display: '+91-1332 – 262705', tel: 'tel:+911332262705' },
				{ display: '263149', tel: 'tel:+911332263149' }
			]
		},
		{
			label: 'Direct Line',
			numbers: [{ display: '+91-1332 – 269434', tel: 'tel:+911332269434' }]
		}
	] as FooterPhoneGroup[],
	email: 'ssd.degree@gmail.com',
	naacBadge: {
		title: 'NAAC Accredited',
		grade: 'Grade B++ (2.77)'
	},
	visitorBaseline: 42726,
	mapEmbedUrl:
		'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14649.526712928375!2d77.885639!3d29.873881!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb37e487111a3%3A0xf54c895daffae18!2sSRI%20SANATAN%20DHARM%20PRAKASH%20CHAND%20KANYA%20INTER%20COLLEGE%2C%20ROORKEE!5e1!3m2!1sen!2sin!4v1796105931068!5m2!1sen!2sin',
	copyrightText: '©.सर्वाधिकार सुरक्षित . श्री सनातन धर्म प्रकाश चंन्द कन्या महाविद्यालय-2026-27',
	poweredBy: {
		prefix: 'Website Powered by',
		name: 'FSIR Roorkee',
		href: 'https://fsir.in'
	}
};

export const quickLinks: FooterLink[] = [
	{ label: 'DHE UTTARAKHAND', href: 'https://he.uk.gov.in/' },
	{ label: 'UGC', href: 'https://ugc.ac.in/' },
	{ label: 'HNBGU', href: 'https://www.hnbgu.ac.in/home' },
	{ label: 'NAAC', href: 'https://naac.gov.in/index.php/en/' },
	{ label: 'UKGOV', href: 'https://uk.gov.in/' },
	{ label: 'SCHOLARSHIP', href: 'http://escholarship.uk.gov.in/Home.aspx' },
	{ label: 'RTI UTTARAKHAND', href: 'https://uic.gov.in/' },
	{ label: 'AADHAR CARD', href: 'http://uidai.gov.in/hi' }
];
