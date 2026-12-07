import type { PaginationParams } from '../common.ts';
import type { WebinarSubtype, WebinarUserType } from '../models/webinar.ts';

/** Получить вебинары */
export interface GetWebinarsRequest extends PaginationParams {
  /** Вид вебинара. Неизвестное значение — HTTP 400 */
  type?: WebinarSubtype;
}

/** Получить статистику участников вебинара */
export interface GetWebinarStatsRequest extends PaginationParams {
  /** ID вебинара */
  webinarId: number;
  /** Вид вебинара */
  type?: WebinarSubtype;
  /** Номер запуска, без него — последний. У живого вебинара — 0 */
  launchNumber?: number;
  /** Нижняя граница даты вебинара, `Y-m-d` или `Y-m-d H:i:s` */
  minDate?: string;
  /** Верхняя граница даты вебинара, `Y-m-d` или `Y-m-d H:i:s` */
  maxDate?: string;
  /** Сколько каждый участник смотрел вебинар, досмотрел ли до конца, когда входил и выходил */
  show_presence?: boolean;
  /** Клики участников по важным блокам */
  show_clicks?: boolean;
  /** Сообщения участников в чате вебинара, включая удалённые */
  show_comments?: boolean;
  /** Заказы участников, созданные на странице вебинара или на странице после него */
  show_deals?: boolean;
  /** Платежи участников с ID заказа */
  show_payments?: boolean;
}

/** Получить вебинары по ID */
export interface GetWebinarsByIdsRequest {
  /** Массив ID вебинаров */
  ids: number[];
}

/** Отправить сообщение в чат вебинара */
export interface SendWebinarMessageRequest {
  /** ID пользователя-модератора / автора сообщения */
  moderatorId: number;
  /** ID вебинара */
  webinarId: number;
  /** Текст сообщения */
  text: string;
  /** ID запущенного автовебинара (для типов "Частые параллельные запуски" или "По расписанию") */
  webinarLaunchNumber?: number;
  /** Ответить лично — нужны replyToUserId и replyToUserType, без них сообщение уйдёт всем */
  isPrivateReply?: boolean;
  /** ID пользователя, на сообщение которого отвечаем */
  replyToUserId?: number;
  /** Тип пользователя, на сообщение которого отвечаем */
  replyToUserType?: WebinarUserType;
}

/** Действие модерации сообщения в чате вебинара */
export type WebinarMessageModerationAction =
  | 'delete'
  | 'premoderation_accept'
  | 'premoderation_reject'
  | 'premoderation_reject_all';

/** Модерация сообщения в чате вебинара */
export interface ModerateWebinarMessageRequest {
  /** ID вебинара */
  webinarId: number;
  /** ID сообщения в чате вебинара */
  commentId: number;
  /** Действие модерации */
  action: WebinarMessageModerationAction;
  /** ID пользователя-модератора */
  moderatorId: number;
}

/** Действие модерации пользователя вебинара */
export type WebinarUserModerationAction = 'isolation' | 'isolation_remove';

/** Модерация пользователя вебинара */
export interface ModerateWebinarUserRequest {
  /** ID вебинара */
  webinarId: number;
  /** ID пользователя */
  userId: number;
  /** Тип пользователя */
  userType: WebinarUserType;
  /** Действие модерации */
  action: WebinarUserModerationAction;
  /** ID запущенного автовебинара (для типов "Частые параллельные запуски" или "По расписанию") */
  webinarLaunchNumber?: number;
  /** ID пользователя-модератора */
  moderatorId: number;
}
