import fs from 'fs';
import path from 'path';

// Define the path to the JSON file
const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'policies.json');

// Ensure the directory and file exist
function ensureFile() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
    }
}

// Read policies from the file
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getPolicies(): any[] {
    ensureFile();
    try {
        const fileContent = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(fileContent);
    } catch (error) {
        console.error("Error reading policies file:", error);
        return [];
    }
}

// Add a policy to the file
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function addPolicy(policy: any) {
    ensureFile();
    const policies = getPolicies();
    policies.unshift(policy); // Add to top
    fs.writeFileSync(FILE_PATH, JSON.stringify(policies, null, 2));
}

// Get a policy by ID
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getPolicyById(id: string): any | undefined {
    const policies = getPolicies();
    return policies.find((p: { id: string }) => p.id === id);
}
