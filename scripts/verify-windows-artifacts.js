/**
 * Ensures jlink output exists before electron-builder packs the app.
 * Run: gradle (JDK 21) from project root to create bin/ and lib/.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.join(__dirname, "..");
const libDir = path.join(root, "lib");
const javaWin = path.join(root, "bin", "java.exe");
const javaUnix = path.join(root, "bin", "java");
const releaseFile = path.join(root, "release");

if (!fs.existsSync(libDir) || (!fs.existsSync(javaWin) && !fs.existsSync(javaUnix))) {
    console.error(
        "Missing Java runtime bundle. From the project root, with JDK 21 and JAVA_HOME set, run: gradle"
    );
    console.error("Expected: bin/java(.exe) and lib/ (jlink output).");
    process.exit(1);
}

if (!fs.existsSync(releaseFile)) {
    console.error('Missing jlink metadata file "release" in project root. Run `gradle` to completion.');
    process.exit(1);
}
