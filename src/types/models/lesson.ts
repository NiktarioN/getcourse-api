/** Общие поля дополнительного поля ответа на урок */
interface LessonAnswerAdditionalFieldBase {
  id: number;
  title: string;
  required: string | boolean;
  hidden: boolean;
}

/** Дополнительное поле ответа на урок, форма `value` зависит от `type` */
export type LessonAnswerAdditionalField =
  | (LessonAnswerAdditionalFieldBase & {
      type: 'string_with_audio';
      /** `hash` — имя аудиофайла `<hash>.webm`. `null` — поле не заполнено */
      value: { text: string; hash: string } | null;
    })
  | (LessonAnswerAdditionalFieldBase & {
      type: 'string' | 'text' | 'audio' | 'currency' | 'float' | 'checkbox' | 'file' | 'file_list';
      /**
       * `file` — ссылка на скачивание, `file_list` — JSON-строка вида `{"files":[…]}`,
       * `audio` — имя файла `<hash>.webm`, `currency` и `float` — число строкой,
       * `checkbox` — `"1"`. `null` — поле не заполнено
       */
      value: string | null;
    });

/** Комментарий к ответу на урок */
export interface LessonAnswerComment {
  id: number;
  comment_text: string;
  user_id: number;
  files: string[];
  created_at: string;
}

/** Созданный комментарий к ответу на урок */
export type AddedLessonAnswerComment = Omit<LessonAnswerComment, 'files'> & {
  /** JSON-строка вида `{"files":[…]}` */
  files: string;
};

/** Статус ответа на урок */
export type LessonAnswerStatus = 'new' | 'declined' | 'accepted' | 'viewed';

/** Тип ответа на урок */
export type LessonAnswerType = 'mission_answer' | 'free_comment' | 'mission_answer_no_check';

/** Результат теста в ответе на урок */
export interface LessonAnswerTesting {
  testing_answer_id: number;
  testing_id: number;
  status: 'active' | 'complete';
  questions_count: number;
  answers_count: number;
  right_answers_count: number;
}

/** Ответ на урок */
export interface LessonAnswer {
  id: number;
  lesson_id: number;
  lesson_name: string;
  answer_text: string;
  user_id: number;
  created_at: string;
  updated_at: string;
  status: LessonAnswerStatus;
  type: LessonAnswerType;
  reviewer_user_id: number;
  reviewed_at: string | null;
  review_text?: string | null;
  review_file?: string | null;
  training_id: number;
  training_name: string;
  need_teacher_reaction: 1 | 0;
  need_teacher_reaction_at: string;
  response_teacher_id: number | null;
  files: string[];
  comments: LessonAnswerComment[];
  additional_fields: LessonAnswerAdditionalField[];
  testing: LessonAnswerTesting | null;
}

/** Ответ на урок после смены статуса */
export type LessonAnswerStatusChange = Pick<
  LessonAnswer,
  | 'id'
  | 'lesson_id'
  | 'user_id'
  | 'created_at'
  | 'updated_at'
  | 'reviewer_user_id'
  | 'reviewed_at'
  | 'status'
  | 'type'
  | 'need_teacher_reaction'
  | 'need_teacher_reaction_at'
  | 'response_teacher_id'
  | 'training_id'
>;
