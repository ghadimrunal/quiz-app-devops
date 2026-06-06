import mongoose from "mongoose";

export const connectDB = async() => {
    await mongoose.connect('mongodb+srv://amberkarjanhavi3_db_user:quizapp12@cluster0.vvaa8pd.mongodb.net/QuizApp')
    .then(() => {console.log('DB CONNECTED')})
}
