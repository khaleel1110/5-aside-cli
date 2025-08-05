import * as admin from 'firebase-admin';
import * as readline from "node:readline";
import { AddingUsersDb } from "./student/adding-student-db";
import { CreateUsers } from "./user-management/create-users";

// Initialize Firebase Admin SDK
export const ad = admin.initializeApp({
    projectId: "aside-5ecd0",
    storageBucket: 'gs://aside-5ecd0.firebasestorage.app',
});

// Set Firebase Emulator hosts (using 127.0.0.1 to avoid IPv6 issues)
process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080"; // Firestore
process.env.FIREBASE_AUTH_EMULATOR_HOST = "127.0.0.1:9099"; // Authentication
process.env.FIREBASE_STORAGE_EMULATOR_HOST = "127.0.0.1:9199"; // Storage

// Create an interface for reading from the standard input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Log environment variables for debugging
console.log('PORT:', process.env.PORT);
console.log('PAYSTACK_SECRET_KEY:', process.env.PAYSTACK_SECRET_KEY);
console.log('FIREBASE_AUTH_EMULATOR_HOST:', process.env.FIREBASE_AUTH_EMULATOR_HOST);
console.log("Select one of the following Options:");
console.log("Send recovery password :");
console.log("Option 1: Seed students, staff, exams and auth-users to db");
console.log("Option 2: Seed savest financial exams");
console.log("Option 3: Upload Photos");

rl.question('Choose an option: ', async (answer: string) => {
    switch (parseInt(answer)) {
        case 1:
            try {
                await Promise.all([
                    AddingUsersDb(),
                    CreateUsers()
                ]);
                console.log('All data seeded successfully!');
            } catch (error) {
                console.error('Error seeding data:', error);
            }
            break;
        default:
            console.log('Invalid selection, please choose between 1 and 3.');
    }

    rl.close();
});