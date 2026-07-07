import { Schema, model } from 'mongoose';

const tagEnum = [
  'Work',
  'Personal',
  'Meeting',
  'Shopping',
  'Ideas',
  'Travel',
  'Finance',
  'Health',
  'Important',
  'Todo',
];

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: false,
      default: '',
      trim: true,
    },
    tag: {
      type: String,
      enum: tagEnum,
      required: false,
      default: 'Todo',
    },
  },
  {
    timestamps: true,
  },
);

const Note = model('Note', noteSchema);

export default Note;
