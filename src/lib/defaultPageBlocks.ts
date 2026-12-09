function buildBlocksHtml(blocks: unknown[]): string {
	return `<!--BLOCKS_JSON:${encodeURIComponent(JSON.stringify(blocks))}-->`;
}

const NON_TEACHING_STAFF_BLOCKS = [
	{
		type: 'text',
		level: 'h2',
		heading: 'Non Teaching Staff (Regular / Grant-in-Aid)',
		body: '',
	},
	{
		type: 'table',
		headers: ['S.No.', 'Name', 'Designation'],
		rows: [
			['1', 'Vacant (1)', 'Routine Clerk'],
			['2', 'Vacant (2)', 'Routine Clerk'],
			['3', 'Vacant', 'Librarian'],
			['4', 'Vacant', 'Library Clerk'],
			['5', 'Vacant', 'Class IV'],
			['6', 'Sh. Ram Raj', 'Class IV'],
			['7', 'Sh. Ravinder', 'Class IV'],
			['8', 'Sh. Pankaj', 'Class IV'],
			['9', 'Sh. Teerath Pal', 'Class IV'],
			['10', 'Smt. Sublesh', 'Class IV'],
			['11', 'Sh. Asish Birla', 'Class IV (Sweeper)'],
			['12', 'Sh. Umesh Kumar (UPNL)', 'Class IV'],
			['13', 'Sh. Rajesh Kumar (UPNL)', 'Class IV'],
		],
	},
	{
		type: 'text',
		level: 'h2',
		heading: 'Non Teaching Staff (S.F.S.) — Self Financing Scheme',
		body: '',
	},
	{
		type: 'table',
		headers: ['S.No.', 'Name', 'Designation'],
		rows: [
			['1', 'Mr. Rakesh Sharma', 'Sr. office clerk'],
			['2', 'Mr. Nishant Pandit', 'Sr. office clerk'],
			['3', 'Mrs. Preeti Sharma', 'Library Incharge'],
			['4', 'Mrs. Mukta Sighal', 'Library Clerk'],
			['5', 'Mr. Vinod Kumar', 'Lab Assistant, Botany'],
			['6', 'Mr. Shiv Mangal Verma', 'Lab Assistant, Zoology'],
			['7', 'Mr. Sandeep Bhatnagar', 'Lab Assistant, Chemistry'],
			['8', 'Mrs. Neetu Tayal', 'Lab Assistant, Computer'],
			['9', 'Mr. Anil Dua', 'Lab Assistant, Physics'],
			['10', 'Mr. Ajay Avinash', 'Computer Operator'],
			['11', 'Shri. Gagan Arora', 'Library Attendant'],
			['12', 'Shri Telu Ram', 'Lab Attendant'],
			['13', 'Shri. Satya Prakesh', 'Lab Attendant'],
			['14', 'Shri. Mukesh', 'Lab Attendant (M.A)'],
			['15', 'Sh. Aman Kumar', 'Lab Attendant'],
			['16', 'Sh. Aman Kumar', 'Lab Attendant'],
			['17', 'Sh. Shagun', 'Sweeper'],
		],
	},
];

const STUDENT_ENROLMENT_BLOCKS = [
	{
		type: 'stats',
		items: [
			{ value: '1390', label: 'Total Registered' },
			{ value: '779', label: 'B.A. (I, II, III)' },
			{ value: '512', label: 'B.Sc. (I, II, III)' },
			{ value: '99', label: 'M.A. (Drawing & Political)' },
		],
	},
	{
		type: 'text',
		level: 'h2',
		heading: 'Student Enrollment 2016–17',
		body: '',
	},
	{
		type: 'table',
		headers: ['S.No.', 'Class', 'Stream', 'Registered Students'],
		rows: [
			['1', 'B.A. I', 'Arts (UG)', '294'],
			['2', 'B.A. II', 'Arts (UG)', '270'],
			['3', 'B.A. III', 'Arts (UG)', '215'],
			['4', 'B.Sc. I', 'Science (UG)', '178'],
			['5', 'B.Sc. II', 'Science (UG)', '181'],
			['6', 'B.Sc. III', 'Science (UG)', '153'],
			['7', 'M.A. I (DRAWING)', 'Postgraduate', '30'],
			['8', 'M.A. I (POLITICAL)', 'Postgraduate', '24'],
			['9', 'M.A. II (DRAWING)', 'Postgraduate', '24'],
			['10', 'M.A. II (POLITICAL)', 'Postgraduate', '21'],
		],
	},
];

const ACADEMIC_CALENDAR_BLOCKS = [
	{
		type: 'document',
		label: 'Academic Calendar 2026–27',
		url: '/Academic-Calender-2026-27.pdf',
		inlinePreview: true,
	},
	{
		type: 'document',
		label: 'Academic Calendar 2025–2026',
		url: '/Academic-Calendar-2025-2026.pdf',
		inlinePreview: true,
	},
];

export function getDefaultPageBlocksHtml(slug: string): string {
	switch (slug) {
		case 'non-teaching-staff':
			return buildBlocksHtml(NON_TEACHING_STAFF_BLOCKS);
		case 'student-enrolment':
			return buildBlocksHtml(STUDENT_ENROLMENT_BLOCKS);
		case 'academic-calendar':
			return buildBlocksHtml(ACADEMIC_CALENDAR_BLOCKS);
		default:
			return '';
	}
}
