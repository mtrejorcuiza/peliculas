

import * as mongoose from 'mongoose';

const Schema = mongoose.Schema;

export interface IGenero extends mongoose.Document {  
    genero: string;   
 }

 const GeneroSchema = new Schema(
    {
        genero: {
            type: String,
            required: [true, 'genero required'],
            unique: true
        }
    }
    
 );

const Genero = mongoose.model<IGenero>("Genero", GeneroSchema);
export default Genero;