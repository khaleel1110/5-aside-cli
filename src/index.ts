
import * as admin from 'firebase-admin';
import { AddingUsersDb} from "./student/adding-student-db";
import * as readline from "node:readline";


export const ad = admin.initializeApp({
    projectId: "aside-5ecd0",
    storageBucket: 'gs://aside-5ecd0.firebasestorage.app',
});

// Set the Firebase Emulator host and port
process.env.FIRESTORE_EMULATOR_HOST = "localhost:8080"; // Firestore
process.env.FIREBASE_AUTH_EMULATOR_HOST = "localhost:9099"; // Authentication
process.env.FIREBASE_STORAGE_EMULATOR_HOST = "localhost:9199"; // Storage

// Create an interface for reading from the standard input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log('PORT:', process.env.PORT);
console.log('PAYSTACK_SECRET_KEY:', process.env.PAYSTACK_SECRET_KEY);
console.log("Select one of the following Options:");
console.log("Send recovery password :");
console.log("Option 1: Seed students, staff, exams and auth-users to db");
console.log("Option 2: Seed savest financial exams");
console.log("Option 3: Upload Photos");

rl.question('Choose an option: ', async (answer: string) => {
    switch (parseInt(answer)) {
        case 1:
            await Promise.all([
                AddingUsersDb(),

            ]);
            console.log('All data seeded successfully!');
            break;
       /* case 2:
            console.log('You selected 2.');
            await SavesFinancialQuestionExams();
            break;*/

        default:
            console.log('Invalid selection, please choose between 1 and 3.');
    }

    rl.close();
});