export interface FacultyMember {
	sno: number;
	name: string;
	designation: string;
	qualification: string;
	facultyGroup?: 'Arts Faculty' | 'Science Faculty (S.F.S.)';
}

export const pgFacultyList: FacultyMember[] = [
	{
		sno: 1,
		name: 'Ms. Aanchal',
		designation: 'Lecturer, Drawing & Painting Department',
		qualification: 'M.A. NET'
	},
	{
		sno: 2,
		name: 'Ms. Vaishali',
		designation: 'Lecturer, Drawing & Painting Department',
		qualification: 'M.A. NET'
	},
	{
		sno: 3,
		name: 'Dr. Shalini',
		designation: 'Lecturer, Political Science Department',
		qualification: 'M.A, Ph.D'
	},
	{
		sno: 4,
		name: 'Dr. Ruchi Singh',
		designation: 'Lecturer, Political Science Department',
		qualification: 'M.A, Ph. D'
	},
	{
		sno: 5,
		name: 'Dr. Swarnalata Mishra',
		designation: 'Guest Faculty, Drawing & Painting Department',
		qualification: 'M.A. Ph.D'
	},
	{
		sno: 7,
		name: 'Dr. Ruchi Singh',
		designation: 'Lecturer in Political Science',
		qualification: 'M.A. Ph.D'
	}
];

export const graduateArtsFacultyList: FacultyMember[] = [
	{
		sno: 1,
		name: 'Dr. Anupama Garg',
		designation: 'Principal, Professor, English',
		qualification: 'M.A. English, Ph.D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 2,
		name: 'Dr. Alka Arya',
		designation: 'Professor & H.O.D Drawing & Painting',
		qualification: 'M.A. Drg.& Ptg. JRF & NET, Ph.D,',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 3,
		name: 'Dr. Bharti Sharma',
		designation: 'Associate Professor, English',
		qualification: 'M.A English, Ph. D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 4,
		name: 'Dr. Kamna Jain',
		designation: 'Associate Professor, Political Science',
		qualification: 'M.A. Political Science, Ph.D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 5,
		name: 'Dr. Kiran Bala',
		designation: 'Associate Professor, Sociology',
		qualification: 'M.A. Sociology, NET & JRF, Ph.D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 6,
		name: 'Dr. Archana Chauhan',
		designation: 'Assistant Professor, Drawing & Painting',
		qualification: 'M.A. Drawing & Painting Ph.D, D.Lit',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 7,
		name: 'Mrs. Anjali Prasad',
		designation: 'Assistant Professor, Sociology',
		qualification: 'M.A. Sociology, NET',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 8,
		name: 'Dr. Seema Roy',
		designation: 'Lecturer, Hindi (Temporary Employment Against Vacant Post)',
		qualification: 'M.A. Hindi, Ph.D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 9,
		name: 'Ms. Shilpa Kumari',
		designation: 'Lecturer, Economics. (Temporary Employment Against Vacant Post)',
		qualification: 'M.A. NET',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 10,
		name: 'Mrs. Suman Tank',
		designation: 'Lecturer, Hindi (Temporary Employment Against Vacant Post)',
		qualification: 'M.A., Pursuing Ph. D',
		facultyGroup: 'Arts Faculty'
	},
	{
		sno: 11,
		name: 'Mrs. Geeta Bansal',
		designation: 'Lecturer, Sanskrit (Temporary Employment Against Vacant Post)',
		qualification: 'M.A. Hindi',
		facultyGroup: 'Arts Faculty'
	}
];

export const graduateScienceFacultyList: FacultyMember[] = [
	{
		sno: 1,
		name: 'Dr. Asma Siddique',
		designation: 'Lecturer Botany',
		qualification: 'M.Sc. , Ph. D',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 2,
		name: 'Dr. Uma Rani',
		designation: 'Lecturer Botany',
		qualification: 'M.Sc. , Ph. D',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 3,
		name: 'Mrs. Shelley Singhal',
		designation: 'Lecturer Computer',
		qualification: 'M.C.A., M. Tech.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 4,
		name: 'Mrs. Deepti Nagpal',
		designation: 'Lecturer Computer',
		qualification: 'M.C.A, B.C.A',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 5,
		name: 'Dr. Deepika Arya',
		designation: 'Assistant Professor Zoology',
		qualification: 'M.Sc. Ph. D',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 6,
		name: 'Ms. Garima',
		designation: 'Lecturer Zoology',
		qualification: 'M.Sc.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 7,
		name: 'Dr. Jyotika',
		designation: 'Lecturer Physics',
		qualification: 'M.Sc. , Ph. D',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 8,
		name: 'Ms. Tejal Namdev',
		designation: 'Lecturer Physics',
		qualification: 'M. Sc',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 9,
		name: 'Mrs. Pallavi Singh',
		designation: 'Lecturer Chemistry',
		qualification: 'M.Sc. , M. Phil, B. Ed',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 10,
		name: 'Mrs Himani Tyagi',
		designation: 'Lecturer Chemistry',
		qualification: 'M.Sc., M. Phil',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 11,
		name: 'Dr. Parul Chadda',
		designation: 'Lecturer Maths',
		qualification: 'M.Sc. , Ph. D, B.Ed.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 12,
		name: 'Ms. Sheetal',
		designation: 'Lecturer Maths',
		qualification: 'M.Sc.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 13,
		name: 'Ms. Himanshi',
		designation: 'Lecturer Microbiology',
		qualification: 'M.Sc. NET',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 14,
		name: 'Ms. Apoorva',
		designation: 'Lecturer Microbiology',
		qualification: 'M.Sc.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 15,
		name: 'Ms. Neeshu Namdev',
		designation: 'Lecturer Chemistry',
		qualification: 'M.Sc.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	},
	{
		sno: 16,
		name: 'Mrs. Ankan',
		designation: 'Lecturer Chemistry',
		qualification: 'M.Sc.',
		facultyGroup: 'Science Faculty (S.F.S.)'
	}
];
