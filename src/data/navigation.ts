export interface NavItem {
	label: string;
	href: string;
	children?: { label: string; href: string }[];
}

export const navigationItems: NavItem[] = [
	{
		label: 'Home',
		href: '/'
	},
	{
		label: 'About Us',
		href: '/about',
		children: [
			{ label: 'About College', href: '/about/college' },
			{ label: 'Message From President', href: '/about/president-message' },
			{ label: 'Message From Principal', href: '/about/principal-message' },
			{ label: 'RTI Manual', href: '/about/rti-manual' }
		]
	},
	{
		label: 'NAAC | IQAC',
		href: '/naac-iqac',
		children: [
			{ label: 'NAAC | IQAC', href: '/naac-iqac/overview' },
			{ label: 'SSR Links', href: '/naac-iqac/ssr-links' }
		]
	},
	{
		label: 'Administration',
		href: '/administration',
		children: [
			{ label: 'Vision & Mission', href: '/administration/vision-mission' },
			{ label: 'Organogram', href: '/administration/organogram' },
			{ label: 'COLLEGE MANAGEMENT COMMITTEE', href: '/administration/management-committee' },
			{ label: 'College Level Committee', href: '/administration/college-committee' }
		]
	},
	{
		label: 'People',
		href: '/people',
		children: [
			{ label: 'Faculty, Post Graduate (S.F.S.)', href: '/people/faculty-post-graduate-sfs' },
			{ label: 'Faculty List (Graduate Course)', href: '/people/faculty-graduate' },
			{ label: 'Non Teaching Staff', href: '/people/non-teaching-staff' },
			{ label: 'Student Enrolment', href: '/people/student-enrolment' }
		]
	},
	{
		label: 'Academics',
		href: '/academics',
		children: [
			{ label: 'Courses Offered', href: '/academics/courses-offered' },
			{ label: 'Prospectus', href: '/academics/prospectus' },
			{ label: 'Student Enrollment', href: '/academics/student-enrollment' },
			{ label: 'Academic Calendar', href: '/academics/academic-calendar' },
			{ label: 'Syllabus', href: '/academics/syllabus' },
			{
				label: 'Student Progression & Support',
				href: '/academics/student-progression-support'
			},
			{ label: 'Scholarships', href: '/academics/scholarships' },
			{ label: 'Results', href: '/academics/results' },
			{
				label: 'Positions In University Merit List',
				href: '/academics/university-merit-list'
			}
		]
	},
	{
		label: 'Facilities',
		href: '/facilities',
		children: [
			{ label: 'Infrastructure', href: '/facilities/infrastructure' },
			{ label: 'Library', href: '/facilities/library' },
			{ label: 'Physics Laboratory', href: '/facilities/physics-laboratory' },
			{ label: 'Chemistry Laboratory', href: '/facilities/chemistry-laboratory' },
			{ label: 'Computer Laboratory', href: '/facilities/computer-laboratory' },
			{
				label: 'Botany, Zoology & Microbiology Laboratory',
				href: '/facilities/botany-zoology-microbiology-laboratory'
			}
		]
	},
	{
		label: 'Activities',
		href: '/activities',
		children: [
			{ label: 'NSS / Extension Activities', href: '/activities/nss-extension' },
			{ label: 'Sports', href: '/activities/sports' }
		]
	},
	{
		label: 'Photo Gallery',
		href: '/gallery',
		children: [
			{ label: 'N.S.S.', href: '/gallery/nss' },
			{ label: 'Annual Sports', href: '/gallery/annual-sports' },
			{ label: 'Cultural Programs', href: '/gallery/cultural-programs' },
			{ label: 'Yaad Karo Qurbani Pakhwada', href: '/gallery/yaad-karo-qurbani-pakhwada' },
			{ label: 'Activities Of Drawing Deptt.', href: '/gallery/drawing-department' },
			{ label: 'Academic', href: '/gallery/academic' },
			{ label: 'Golden Jubilee', href: '/gallery/golden-jubilee' }
		]
	},
	{
		label: 'Publications',
		href: '/publications',
		children: [
			{ label: 'Aparajita Shodh Patrika', href: '/publications/aparajita-shodh-patrika' },
			{ label: 'Gandhi Smaranotsava Smarika', href: '/publications/gandhi-smaranotsava-smarika' },
			{
				label: 'Abhivyakti Annual Art Exhibition Catalogue',
				href: '/publications/abhivyakti-art-exhibition'
			}
		]
	}
];
