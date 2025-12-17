

import * as mongoose from 'mongoose';

const Schema = mongoose.Schema;

export interface IClasificacion extends mongoose.Document {  
    clasificacion: string;   
 }

 const ClasificacionSchema = new Schema(
    {
        clasificacion: {
            type: String,
            required: [true, 'clasificacion required'],
            unique: true
        }
    }
    
 );

const Clasificacion = mongoose.model<IClasificacion>("Clasificacion", ClasificacionSchema);
export default Clasificacion;