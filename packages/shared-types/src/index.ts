// ==================== User Types ====================

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  ARCHIVED = 'ARCHIVED',
}

export enum TargetLevel {
  BEGINNER = 'BEGINNER',
  ELEMENTARY = 'ELEMENTARY',
  PRE_INTERMEDIATE = 'PRE_INTERMEDIATE',
  INTERMEDIATE = 'INTERMEDIATE',
  UPPER_INTERMEDIATE = 'UPPER_INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export interface UserPreferences {
  uiLanguage?: 'en' | 'vi';
  dailyGoalMinutes?: number;
  autoplay?: boolean;
  subtitleDefault?: boolean;
}

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
  status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
  lastLessonId?: string;
}

export interface User {
  _id: string;
  role: UserRole;
  status: UserStatus;
  fullName: string;
  email: string;
  avatarUrl?: string;
  targetLevel?: TargetLevel;
  enrollments?: Enrollment[];
  preferences?: UserPreferences;
  exp: number;
  coins: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate?: string;
  unlockedItems?: string[];
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type UserPublicProfile = Omit<User, 'enrollments'>;

// ==================== Course Types ====================

export enum CourseStatus {
  DRAFT = 'DRAFT',
  REVIEW = 'REVIEW',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
}

export enum LearningPolicy {
  FREE = 'FREE',
  SEQUENTIAL = 'SEQUENTIAL',
}

export enum SkillTag {
  VOCABULARY = 'VOCABULARY',
  GRAMMAR = 'GRAMMAR',
  LISTENING = 'LISTENING',
  SPEAKING = 'SPEAKING',
  READING = 'READING',
  WRITING = 'WRITING',
  PRONUNCIATION = 'PRONUNCIATION',
  MIXED = 'MIXED',
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  level: TargetLevel;
  skillTags?: SkillTag[];
  learningObjectives?: string[];
  prerequisites?: string[];
  thumbnailUrl?: string;
  estimatedHours?: number;
  learningPolicy: LearningPolicy;
  status: CourseStatus;
  moduleCountCache?: number;
  lessonCountCache?: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

// ==================== Module Types ====================

export interface Module {
  _id: string;
  courseId: string;
  title: string;
  description?: string;
  orderIndex: number;
  learningPolicy?: LearningPolicy;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
}

// ==================== Lesson Types ====================

export enum LessonType {
  VIDEO = 'VIDEO',
  TEXT = 'TEXT',
  QUIZ = 'QUIZ',
}

export enum LessonStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
}

export enum BlockType {
  RICH_TEXT = 'RICH_TEXT',
  VOCAB_SET = 'VOCAB_SET',
  GRAMMAR_NOTE = 'GRAMMAR_NOTE',
  AUDIO_CLIP = 'AUDIO_CLIP',
  VIDEO_PLAYER = 'VIDEO_PLAYER',
  READING_PASSAGE = 'READING_PASSAGE',
  DIALOGUE = 'DIALOGUE',
  PRONUNCIATION_NOTE = 'PRONUNCIATION_NOTE',
  SPEAKING_PROMPT = 'SPEAKING_PROMPT',
  WRITING_PROMPT = 'WRITING_PROMPT',
  INLINE_PRACTICE = 'INLINE_PRACTICE',
  FILE_ATTACHMENT = 'FILE_ATTACHMENT',
  TIP_BOX = 'TIP_BOX',
  QUIZ = 'QUIZ',
  FLASHCARD = 'FLASHCARD',
  FILL_BLANK = 'FILL_BLANK',
  SPEAKING_PRONUNCIATION = 'SPEAKING_PRONUNCIATION',
  SPEAKING_ROLEPLAY = 'SPEAKING_ROLEPLAY',
  MATCHING_PAIRS = 'MATCHING_PAIRS',
  SENTENCE_ORDERING = 'SENTENCE_ORDERING',
  AUDIO_DICTATION = 'AUDIO_DICTATION',
  ERROR_IDENTIFICATION = 'ERROR_IDENTIFICATION',
  CATEGORIZATION = 'CATEGORIZATION',
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface QuizData {
  question: string;
  options: QuizOption[];
  explanation?: string;
}

export interface FlashcardItem {
  id: string;
  term: string;
  pronunciation?: string;
  meaning: string;
  example?: string;
}

export interface FlashcardData {
  cards: FlashcardItem[];
}

export interface FillBlankData {
  text: string;           // Cú pháp: I [blank:am] learning.
}

export interface MatchingPairItem {
  id: string;
  left: string;
  right: string;
}

export interface MatchingPairsData {
  pairs: MatchingPairItem[];
}

export interface SentenceOrderingData {
  correctSentence: string;
  explanation?: string;
}

export interface AudioDictationData {
  audioUrl?: string; // if provided, use it
  ttsText?: string;  // fallback: use browser TTS
  correctText: string;
}

export interface ErrorIdentificationOption {
  id: string;
  text: string;
  isError: boolean;
  correction?: string;
}

export interface ErrorIdentificationData {
  sentence: string; // the base sentence possibly with placeholders if needed, or just plain text and the options map to indices. For simplicity, we can let frontend parse {{id}} tags.
  parts: { id: string; text: string; isInteractive: boolean; isError?: boolean; correction?: string }[];
}

export interface CategorizationCategory {
  id: string;
  name: string;
}

export interface CategorizationItem {
  id: string;
  text: string;
  categoryId: string;
}

export interface CategorizationData {
  categories: CategorizationCategory[];
  items: CategorizationItem[];
}

// ------------------------------------------------------------------
// AI Features Types
// ------------------------------------------------------------------

export interface AiChatMessage {
  role: 'user' | 'model'; // theo chuẩn Gemini API
  content: string;
  timestamp: Date;
}

export interface AiChatSession {
  _id?: string;
  userId: string;
  lessonId: string;
  messages: AiChatMessage[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ContentBlock {
  blockId?: string; // Optional for creation
  type: BlockType;  // Note: in early drafts I used 'blockType', but 'type' is cleaner. I will use 'type'.
  orderIndex: number; // Note: 'orderIndex' aligns with DB schema
  required?: boolean;
  title?: string;
  data: Record<string, unknown>;
  mediaRefs?: string[];
}

export interface Lesson {
  _id: string;
  moduleId: string;
  courseId: string;
  title: string;
  type: LessonType;
  orderIndex: number;
  status: LessonStatus;
  blocks?: ContentBlock[];
  completionPolicy?: any; // To be typed fully in Phase 3
  aiConfig?: any;         // To be typed fully in Phase 5
  createdAt: string;
  updatedAt: string;
}

// ==================== MediaAsset Types ====================

export interface MediaAsset {
  _id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  uploadedBy: string;
  createdAt: string;
  updatedAt: string;
}

export enum CompletionConditionType {
  VIDEO_WATCH_PERCENT = 'VIDEO_WATCH_PERCENT',
  AUDIO_LISTEN_PERCENT = 'AUDIO_LISTEN_PERCENT',
  TEXT_READ_PERCENT = 'TEXT_READ_PERCENT',
  REQUIRED_BLOCKS_COMPLETED = 'REQUIRED_BLOCKS_COMPLETED',
  QUIZ_PASSED = 'QUIZ_PASSED',
  SPEAKING_MIN_SECONDS = 'SPEAKING_MIN_SECONDS',
  WRITING_SUBMITTED = 'WRITING_SUBMITTED',
  MIN_STUDY_SECONDS = 'MIN_STUDY_SECONDS',
}

export interface CompletionCondition {
  type: CompletionConditionType;
  value?: number;
}

export interface CompletionPolicy {
  mode: 'ALL_REQUIRED' | 'ANY';
  conditions: CompletionCondition[];
}

export interface AIConfig {
  chatbotEnabled?: boolean;
  speakingEnabled?: boolean;
  writingFeedbackEnabled?: boolean;
  suggestedPrompts?: string[];
  systemPrompt?: string;
  scenarioRefs?: string[];
}

// ==================== Progress Types ====================

export enum ProgressStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  LOCKED = 'LOCKED',
}

export interface ProgressMetrics {
  readPercent?: number;
  watchPercent?: number;
  audioPercent?: number;
  requiredBlocksCompleted?: number;
  requiredBlocksTotal?: number;
  speakingSeconds?: number;
  writingSubmitted?: number;
  studySeconds?: number;
}

// ==================== API Types ====================

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data: T;
  errorCode?: string | null;
  meta: {
    requestId: string;
    timestamp: string;
  };
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ==================== Auth Types ====================

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: UserPublicProfile;
  tokens: AuthTokens;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

// ==================== Error Codes ====================

export enum ErrorCode {
  AUTH_INVALID_CREDENTIALS = 'AUTH_INVALID_CREDENTIALS',
  AUTH_ACCOUNT_SUSPENDED = 'AUTH_ACCOUNT_SUSPENDED',
  AUTH_TOKEN_EXPIRED = 'AUTH_TOKEN_EXPIRED',
  AUTH_TOKEN_INVALID = 'AUTH_TOKEN_INVALID',
  AUTH_UNAUTHORIZED = 'AUTH_UNAUTHORIZED',
  AUTH_FORBIDDEN = 'AUTH_FORBIDDEN',
  COURSE_NOT_FOUND = 'COURSE_NOT_FOUND',
  LESSON_LOCKED = 'LESSON_LOCKED',
  QUIZ_MAX_ATTEMPTS_REACHED = 'QUIZ_MAX_ATTEMPTS_REACHED',
  AI_PROVIDER_UNAVAILABLE = 'AI_PROVIDER_UNAVAILABLE',
  MEDIA_UPLOAD_INVALID_TYPE = 'MEDIA_UPLOAD_INVALID_TYPE',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  NOT_FOUND = 'NOT_FOUND',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
}
