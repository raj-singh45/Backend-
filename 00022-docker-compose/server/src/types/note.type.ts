import { noteSchema } from "../models/notes.model.js";
import type{InferSchemaType,HydratedDocument} from "mongoose"
//kind of utility tye or genric 
export type Note = InferSchemaType<typeof noteSchema> ;//noteSchema ke andr sbhi property ka datatype banake ek object me Note me store krdega
export type NoteDocument = HydratedDocument<Note>//datatype ko mongodb document me banane ke kaam ata hai 
//"This is not just an object containing title and content. It is a Mongoose document containing those properties and Mongoose document functionality."

/**
 * POST /api/notes  req.body :Note
 */