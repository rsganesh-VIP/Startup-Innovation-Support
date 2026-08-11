export interface VerificationResult {
  isValid: boolean;
  collegeName?: string;
  error?: string;
}

const KNOWN_COLLEGE_DOMAINS: Record<string, string> = {
  'vnit.ac.in': 'Visvesvaraya National Institute of Technology (VNIT)',
  'iitb.ac.in': 'IIT Bombay',
  'iitd.ac.in': 'IIT Delhi',
  'iitm.ac.in': 'IIT Madras',
  'iitk.ac.in': 'IIT Kanpur',
  'bits-pilani.ac.in': 'BITS Pilani',
  'nitk.edu.in': 'NIT Surathkal',
  'nitt.edu': 'NIT Trichy',
  'coep.ac.in': 'COEP Technological University',
  'dtu.ac.in': 'Delhi Technological University',
  'nsut.ac.in': 'Netaji Subhas University of Technology',
  'iiit.ac.in': 'IIIT Hyderabad',
  'vit.ac.in': 'Vellore Institute of Technology',
  'srmist.edu.in': 'SRM Institute of Science & Tech',
  'manipal.edu': 'Manipal Academy of Higher Education',
};

export function validateCollegeEmail(email: string): VerificationResult {
  if (!email || !email.includes('@')) {
    return { isValid: false, error: 'Invalid email format' };
  }

  const domain = email.split('@')[1].toLowerCase();

  // Check known college domain list
  if (KNOWN_COLLEGE_DOMAINS[domain]) {
    return {
      isValid: true,
      collegeName: KNOWN_COLLEGE_DOMAINS[domain]
    };
  }

  // Check standard educational TLD extensions (.edu, .ac.in, .edu.in)
  if (domain.endsWith('.edu') || domain.endsWith('.ac.in') || domain.endsWith('.edu.in')) {
    const formattedName = domain.split('.')[0].toUpperCase() + ' Institute';
    return {
      isValid: true,
      collegeName: formattedName
    };
  }

  return {
    isValid: false,
    error: 'Please use your official college email address ending in .ac.in or .edu to register as a student.'
  };
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
