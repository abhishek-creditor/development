--
-- PostgreSQL database dump
--

-- Dumped from database version 16.9
-- Dumped by pg_dump version 17.4

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: avnadmin
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO avnadmin;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: avnadmin
--

COMMENT ON SCHEMA public IS '';


--
-- Name: AccessStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."AccessStatus" AS ENUM (
    'ACTIVE',
    'EXPIRED',
    'CANCELLED'
);


ALTER TYPE public."AccessStatus" OWNER TO avnadmin;

--
-- Name: ActivityAction; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."ActivityAction" AS ENUM (
    'USER_LOGIN',
    'USER_LOGOUT',
    'PROFILE_UPDATED',
    'COURSE_COMPLETED',
    'LESSON_OPENED',
    'LESSON_COMPLETED',
    'QUIZ_STARTED',
    'QUIZ_COMPLETED',
    'ASSIGNMENT_SUBMITTED',
    'COMMENT_POSTED',
    'DEBATE_PARTICIPATED',
    'DEBATE_SUBMITTED',
    'ESSAY_SUBMITTED',
    'MESSAGE_SENT',
    'CERTIFICATE_EARNED',
    'BADGE_EARNED'
);


ALTER TYPE public."ActivityAction" OWNER TO avnadmin;

--
-- Name: AssessmentStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."AssessmentStatus" AS ENUM (
    'PENDING',
    'COMPLETED'
);


ALTER TYPE public."AssessmentStatus" OWNER TO avnadmin;

--
-- Name: BadgeCategoryEnum; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."BadgeCategoryEnum" AS ENUM (
    'COMPLETION',
    'EXCELLENCE',
    'ONE_TIME',
    'PARTICIPATION',
    'CUSTOM'
);


ALTER TYPE public."BadgeCategoryEnum" OWNER TO avnadmin;

--
-- Name: CalendarType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."CalendarType" AS ENUM (
    'PERSONAL',
    'GROUP',
    'COURSE'
);


ALTER TYPE public."CalendarType" OWNER TO avnadmin;

--
-- Name: ContentStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."ContentStatus" AS ENUM (
    'DRAFT',
    'PUBLISHED',
    'ARCHIVED'
);


ALTER TYPE public."ContentStatus" OWNER TO avnadmin;

--
-- Name: CourseLevel; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."CourseLevel" AS ENUM (
    'BEGINNER',
    'INTERMEDIATE',
    'ADVANCE'
);


ALTER TYPE public."CourseLevel" OWNER TO avnadmin;

--
-- Name: CourseType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."CourseType" AS ENUM (
    'SEQUENTIAL',
    'OPEN'
);


ALTER TYPE public."CourseType" OWNER TO avnadmin;

--
-- Name: DebateGroup; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."DebateGroup" AS ENUM (
    'FOR',
    'AGAINST'
);


ALTER TYPE public."DebateGroup" OWNER TO avnadmin;

--
-- Name: Difficulty; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."Difficulty" AS ENUM (
    'EASY',
    'MEDIUM',
    'HARD'
);


ALTER TYPE public."Difficulty" OWNER TO avnadmin;

--
-- Name: EngagementType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."EngagementType" AS ENUM (
    'LIKE',
    'DISLIKE'
);


ALTER TYPE public."EngagementType" OWNER TO avnadmin;

--
-- Name: Frequency; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."Frequency" AS ENUM (
    'DAILY',
    'WEEKLY',
    'MONTHLY',
    'YEARLY'
);


ALTER TYPE public."Frequency" OWNER TO avnadmin;

--
-- Name: GradingStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."GradingStatus" AS ENUM (
    'GRADED',
    'PENDING'
);


ALTER TYPE public."GradingStatus" OWNER TO avnadmin;

--
-- Name: GrantType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."GrantType" AS ENUM (
    'MANUAL',
    'PAYMENT',
    'PROMOTION'
);


ALTER TYPE public."GrantType" OWNER TO avnadmin;

--
-- Name: GroupRole; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."GroupRole" AS ENUM (
    'ADMIN',
    'LEARNER'
);


ALTER TYPE public."GroupRole" OWNER TO avnadmin;

--
-- Name: LockModules; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."LockModules" AS ENUM (
    'LOCKED',
    'UNLOCKED'
);


ALTER TYPE public."LockModules" OWNER TO avnadmin;

--
-- Name: MessageType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."MessageType" AS ENUM (
    'TEXT',
    'IMAGE',
    'VIDEO',
    'AUDIO',
    'FILE'
);


ALTER TYPE public."MessageType" OWNER TO avnadmin;

--
-- Name: OrderStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."OrderStatus" AS ENUM (
    'PENDING',
    'COMPLETED',
    'CANCELLED',
    'FAILED',
    'NOT_ATTEMPTED'
);


ALTER TYPE public."OrderStatus" OWNER TO avnadmin;

--
-- Name: ParticipantRole; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."ParticipantRole" AS ENUM (
    'HOST',
    'EDITOR',
    'VIEWER'
);


ALTER TYPE public."ParticipantRole" OWNER TO avnadmin;

--
-- Name: PaymentStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."PaymentStatus" AS ENUM (
    'SUCCESS',
    'FAILED',
    'PENDING'
);


ALTER TYPE public."PaymentStatus" OWNER TO avnadmin;

--
-- Name: PostType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."PostType" AS ENUM (
    'POST',
    'ANNOUNCEMENT'
);


ALTER TYPE public."PostType" OWNER TO avnadmin;

--
-- Name: QuestionType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."QuestionType" AS ENUM (
    'MCQ',
    'SCQ',
    'TRUE_FALSE',
    'ONE_WORD',
    'FILL_UPS',
    'DESCRIPTIVE',
    'MATCHING'
);


ALTER TYPE public."QuestionType" OWNER TO avnadmin;

--
-- Name: QuizType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."QuizType" AS ENUM (
    'GENERAL',
    'FINAL'
);


ALTER TYPE public."QuizType" OWNER TO avnadmin;

--
-- Name: ReminderMethod; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."ReminderMethod" AS ENUM (
    'EMAIL',
    'PUSH'
);


ALTER TYPE public."ReminderMethod" OWNER TO avnadmin;

--
-- Name: ResourceType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."ResourceType" AS ENUM (
    'VIDEO',
    'PDF',
    'TRANSCRIPT',
    'AUDIO',
    'LINK',
    'IMAGE',
    'TEXT',
    'SCORM'
);


ALTER TYPE public."ResourceType" OWNER TO avnadmin;

--
-- Name: TicketCategory; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."TicketCategory" AS ENUM (
    'TECHNICAL_SUPPORT',
    'BILLING_PAYMENTS',
    'ACCOUNT_ISSUES',
    'COURSE_CONTENT',
    'OTHER'
);


ALTER TYPE public."TicketCategory" OWNER TO avnadmin;

--
-- Name: TicketPriority; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."TicketPriority" AS ENUM (
    'LOW',
    'MEDIUM',
    'HIGH'
);


ALTER TYPE public."TicketPriority" OWNER TO avnadmin;

--
-- Name: TicketStatus; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."TicketStatus" AS ENUM (
    'PENDING',
    'IN_PROGRESS',
    'RESOLVED',
    'CLOSED'
);


ALTER TYPE public."TicketStatus" OWNER TO avnadmin;

--
-- Name: Visibility; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."Visibility" AS ENUM (
    'PRIVATE',
    'SHARED',
    'PUBLIC'
);


ALTER TYPE public."Visibility" OWNER TO avnadmin;

--
-- Name: VoteType; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public."VoteType" AS ENUM (
    'FOR',
    'AGAINST',
    'SUPPORT'
);


ALTER TYPE public."VoteType" OWNER TO avnadmin;

--
-- Name: auth_provider_enum; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public.auth_provider_enum AS ENUM (
    'local',
    'google'
);


ALTER TYPE public.auth_provider_enum OWNER TO avnadmin;

--
-- Name: gender_enum; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public.gender_enum AS ENUM (
    'male',
    'female',
    'other'
);


ALTER TYPE public.gender_enum OWNER TO avnadmin;

--
-- Name: role_enum; Type: TYPE; Schema: public; Owner: avnadmin
--

CREATE TYPE public.role_enum AS ENUM (
    'user',
    'admin',
    'instructor'
);


ALTER TYPE public.role_enum OWNER TO avnadmin;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


ALTER TABLE public._prisma_migrations OWNER TO avnadmin;

--
-- Name: activity_log; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.activity_log (
    id text NOT NULL,
    "userId" text NOT NULL,
    action public."ActivityAction" NOT NULL,
    "targetId" text,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.activity_log OWNER TO avnadmin;

--
-- Name: assignment_questions; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.assignment_questions (
    id text NOT NULL,
    question_text text NOT NULL,
    points integer NOT NULL,
    minimum_words integer,
    maximum_words integer,
    assignment_id text NOT NULL
);


ALTER TABLE public.assignment_questions OWNER TO avnadmin;

--
-- Name: assignment_submission; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.assignment_submission (
    id text NOT NULL,
    assignment_id text NOT NULL,
    student_id text NOT NULL,
    url character varying(500) NOT NULL,
    additional_notes text,
    submitted_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ontime boolean,
    grading_status public."GradingStatus" DEFAULT 'PENDING'::public."GradingStatus" NOT NULL,
    score integer,
    feedback text,
    last_accessed timestamp(3) without time zone
);


ALTER TABLE public.assignment_submission OWNER TO avnadmin;

--
-- Name: assignments; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.assignments (
    id text NOT NULL,
    title character varying(150) NOT NULL,
    description text,
    max_score integer DEFAULT 100 NOT NULL,
    time_limit integer NOT NULL,
    difficulty public."Difficulty" DEFAULT 'EASY'::public."Difficulty" NOT NULL,
    instructions jsonb NOT NULL,
    created_by text NOT NULL,
    updated_by text NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    end_date timestamp(3) without time zone,
    module_id text NOT NULL
);


ALTER TABLE public.assignments OWNER TO avnadmin;

--
-- Name: badges; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.badges (
    id text NOT NULL,
    title character varying(150) NOT NULL,
    criteria text NOT NULL,
    icon text NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150),
    category public."BadgeCategoryEnum" NOT NULL
);


ALTER TABLE public.badges OWNER TO avnadmin;

--
-- Name: block_types; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.block_types (
    id text NOT NULL,
    name text NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.block_types OWNER TO avnadmin;

--
-- Name: catalog_courses; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.catalog_courses (
    catalog_id text NOT NULL,
    course_id text NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.catalog_courses OWNER TO avnadmin;

--
-- Name: catalogs; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.catalogs (
    id text NOT NULL,
    name character varying(100) NOT NULL,
    description character varying(300),
    thumbnail character varying(300),
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.catalogs OWNER TO avnadmin;

--
-- Name: certificates; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.certificates (
    id text NOT NULL,
    user_id text NOT NULL,
    course_id text NOT NULL,
    issued_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "certificateUrl" text NOT NULL,
    "uniqueCode" text NOT NULL,
    "isActive" boolean DEFAULT true NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.certificates OWNER TO avnadmin;

--
-- Name: chat_message; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.chat_message (
    id text NOT NULL,
    sender_id text NOT NULL,
    receiver_id text NOT NULL,
    content text NOT NULL,
    "timeStamp" timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    conversation_id text NOT NULL
);


ALTER TABLE public.chat_message OWNER TO avnadmin;

--
-- Name: chatbot_questions; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.chatbot_questions (
    id text NOT NULL,
    section_id text NOT NULL,
    question character varying(300) NOT NULL,
    response character varying(1000) NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    course_id text,
    lesson_id text
);


ALTER TABLE public.chatbot_questions OWNER TO avnadmin;

--
-- Name: chatbot_sections; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.chatbot_sections (
    id text NOT NULL,
    name character varying(100) NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.chatbot_sections OWNER TO avnadmin;

--
-- Name: comment; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.comment (
    id text NOT NULL,
    post_id text NOT NULL,
    user_id text NOT NULL,
    content text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.comment OWNER TO avnadmin;

--
-- Name: contactus; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.contactus (
    id text NOT NULL,
    first_name character varying(50) NOT NULL,
    last_name character varying(50) NOT NULL,
    email character varying(100) NOT NULL,
    message character varying(300) NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.contactus OWNER TO avnadmin;

--
-- Name: conversations; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.conversations (
    conv_id text NOT NULL,
    subject text NOT NULL,
    user1_id text NOT NULL,
    user2_id text NOT NULL
);


ALTER TABLE public.conversations OWNER TO avnadmin;

--
-- Name: course_admins; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.course_admins (
    course_id text NOT NULL,
    user_id text NOT NULL
);


ALTER TABLE public.course_admins OWNER TO avnadmin;

--
-- Name: course_instructors; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.course_instructors (
    course_id text NOT NULL,
    user_id text NOT NULL,
    "isPrimary" boolean DEFAULT false NOT NULL
);


ALTER TABLE public.course_instructors OWNER TO avnadmin;

--
-- Name: course_reviews; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.course_reviews (
    id text NOT NULL,
    user_id text NOT NULL,
    course_id text NOT NULL,
    rating integer NOT NULL,
    comment character varying(500),
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.course_reviews OWNER TO avnadmin;

--
-- Name: courses; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.courses (
    id text NOT NULL,
    title character varying(150) NOT NULL,
    description text,
    learning_objectives text[],
    "isHidden" boolean DEFAULT false NOT NULL,
    course_status public."ContentStatus" DEFAULT 'DRAFT'::public."ContentStatus" NOT NULL,
    estimated_duration text,
    max_students integer,
    course_level public."CourseLevel" DEFAULT 'BEGINNER'::public."CourseLevel" NOT NULL,
    instructor_id text,
    "courseType" public."CourseType" DEFAULT 'SEQUENTIAL'::public."CourseType" NOT NULL,
    deleted_at timestamp(6) with time zone,
    "lockModules" public."LockModules" DEFAULT 'LOCKED'::public."LockModules" NOT NULL,
    price numeric(10,2) DEFAULT 0.00 NOT NULL,
    "requireFinalQuiz" boolean DEFAULT true NOT NULL,
    thumbnail character varying(300),
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.courses OWNER TO avnadmin;

--
-- Name: debate_participants; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.debate_participants (
    id text NOT NULL,
    debate_id text NOT NULL,
    user_id text NOT NULL,
    "group" public."DebateGroup" NOT NULL,
    joined_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP,
    submitted_at timestamp(3) without time zone,
    last_accessed timestamp(3) without time zone
);


ALTER TABLE public.debate_participants OWNER TO avnadmin;

--
-- Name: debate_response; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.debate_response (
    id text NOT NULL,
    debate_id text NOT NULL,
    text text NOT NULL,
    user_id text NOT NULL,
    marks integer,
    feedback text,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.debate_response OWNER TO avnadmin;

--
-- Name: debates; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.debates (
    id text NOT NULL,
    module_id text NOT NULL,
    title text NOT NULL,
    statement text NOT NULL,
    instruction jsonb,
    status text DEFAULT 'DRAFT'::text NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    "createdBy" character varying(150),
    "updatedBy" character varying(150),
    deleted_at timestamp(3) without time zone,
    start_date timestamp(3) without time zone,
    end_date timestamp(3) without time zone,
    total_marks integer NOT NULL
);


ALTER TABLE public.debates OWNER TO avnadmin;

--
-- Name: engagement; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.engagement (
    id text NOT NULL,
    res_id text NOT NULL,
    user_id text NOT NULL,
    type public."EngagementType" NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.engagement OWNER TO avnadmin;

--
-- Name: essay_submissions; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.essay_submissions (
    id text NOT NULL,
    text text NOT NULL,
    essay_id text NOT NULL,
    student_id text NOT NULL,
    submitted_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ontime boolean,
    time_spent integer NOT NULL,
    word_count integer NOT NULL,
    grading_status public."GradingStatus" DEFAULT 'PENDING'::public."GradingStatus" NOT NULL,
    score integer,
    feedback text,
    last_accessed timestamp(3) without time zone
);


ALTER TABLE public.essay_submissions OWNER TO avnadmin;

--
-- Name: essays; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.essays (
    id text NOT NULL,
    title character varying(150) NOT NULL,
    description character varying(400) NOT NULL,
    max_points integer NOT NULL,
    time_limit integer NOT NULL,
    word_limit integer NOT NULL,
    difficulty public."Difficulty" DEFAULT 'EASY'::public."Difficulty" NOT NULL,
    essay_topic character varying(400) NOT NULL,
    passing_score integer DEFAULT 50 NOT NULL,
    instructions jsonb NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    end_date timestamp(3) without time zone,
    created_by text NOT NULL,
    updated_by text NOT NULL,
    module_id text NOT NULL
);


ALTER TABLE public.essays OWNER TO avnadmin;

--
-- Name: event; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.event (
    id text NOT NULL,
    title text NOT NULL,
    description text,
    "startTime" timestamp(3) without time zone NOT NULL,
    "endTime" timestamp(3) without time zone NOT NULL,
    location text,
    "isRecurring" boolean DEFAULT false NOT NULL,
    "calendarType" public."CalendarType",
    visibility public."Visibility" DEFAULT 'PRIVATE'::public."Visibility" NOT NULL,
    "creatorId" text NOT NULL,
    "updatedBy" character varying(150),
    "groupId" text,
    course_id text
);


ALTER TABLE public.event OWNER TO avnadmin;

--
-- Name: event_participant; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.event_participant (
    id text NOT NULL,
    "eventId" text NOT NULL,
    "userId" text NOT NULL,
    role public."ParticipantRole" DEFAULT 'VIEWER'::public."ParticipantRole" NOT NULL
);


ALTER TABLE public.event_participant OWNER TO avnadmin;

--
-- Name: group_member; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.group_member (
    id text NOT NULL,
    user_id text NOT NULL,
    group_id text NOT NULL,
    role public."GroupRole" DEFAULT 'LEARNER'::public."GroupRole" NOT NULL,
    joined_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.group_member OWNER TO avnadmin;

--
-- Name: group_message; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.group_message (
    id text NOT NULL,
    group_id text NOT NULL,
    sender_id text NOT NULL,
    content text NOT NULL,
    type public."MessageType" DEFAULT 'TEXT'::public."MessageType" NOT NULL,
    mime_type text,
    is_pinned boolean DEFAULT false NOT NULL,
    "timeStamp" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.group_message OWNER TO avnadmin;

--
-- Name: group_post; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.group_post (
    id text NOT NULL,
    group_id text NOT NULL,
    user_id text NOT NULL,
    type public."PostType" DEFAULT 'POST'::public."PostType" NOT NULL,
    title text,
    content text NOT NULL,
    media_url text,
    is_pinned boolean DEFAULT false NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.group_post OWNER TO avnadmin;

--
-- Name: groups; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.groups (
    id text NOT NULL,
    name text NOT NULL,
    description text,
    created_by text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.groups OWNER TO avnadmin;

--
-- Name: lesson_blocks; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.lesson_blocks (
    id text NOT NULL,
    lesson_id text NOT NULL,
    block_type_id text NOT NULL,
    template_id text NOT NULL,
    "order" integer NOT NULL,
    custom_data jsonb NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.lesson_blocks OWNER TO avnadmin;

--
-- Name: lessons; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.lessons (
    id text NOT NULL,
    title character varying(150) NOT NULL,
    description text,
    "order" integer NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    lesson_status public."ContentStatus" DEFAULT 'DRAFT'::public."ContentStatus" NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150),
    estimated_duration integer,
    module_id text NOT NULL
);


ALTER TABLE public.lessons OWNER TO avnadmin;

--
-- Name: like; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public."like" (
    id text NOT NULL,
    post_id text NOT NULL,
    user_id text NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public."like" OWNER TO avnadmin;

--
-- Name: logs; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.logs (
    id text NOT NULL,
    user_id text,
    action character varying(100) NOT NULL,
    entity character varying(50) NOT NULL,
    entity_id character varying(36),
    details jsonb,
    ip_address character varying(45),
    device_info character varying(200),
    "timestamp" timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.logs OWNER TO avnadmin;

--
-- Name: modules; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.modules (
    id text NOT NULL,
    course_id text NOT NULL,
    title character varying(150) NOT NULL,
    description text,
    "order" integer NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    estimated_duration integer,
    module_status public."ContentStatus" DEFAULT 'DRAFT'::public."ContentStatus" NOT NULL,
    thumbnail character varying(300),
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.modules OWNER TO avnadmin;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.notifications (
    id text NOT NULL,
    user_id text NOT NULL,
    type text NOT NULL,
    title character varying(150) NOT NULL,
    message character varying(500) NOT NULL,
    read boolean DEFAULT false NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(6) with time zone NOT NULL,
    related_id text,
    related_type text,
    email_sent boolean DEFAULT false NOT NULL,
    deleted_at timestamp(6) with time zone
);


ALTER TABLE public.notifications OWNER TO avnadmin;

--
-- Name: order_items; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.order_items (
    id text NOT NULL,
    order_id text NOT NULL,
    price numeric(10,2) NOT NULL,
    "catalogId" text,
    "courseId" text,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.order_items OWNER TO avnadmin;

--
-- Name: orders; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.orders (
    id text NOT NULL,
    user_id text NOT NULL,
    total_amount numeric(10,2) NOT NULL,
    order_date timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    order_status public."OrderStatus" DEFAULT 'PENDING'::public."OrderStatus" NOT NULL,
    payment_id character varying(150),
    payment_method character varying(100),
    deleted_at timestamp(6) with time zone
);


ALTER TABLE public.orders OWNER TO avnadmin;

--
-- Name: payments; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.payments (
    id text NOT NULL,
    order_id text NOT NULL,
    amount numeric(10,2) NOT NULL,
    status public."PaymentStatus" NOT NULL,
    transaction_id character varying(100),
    payment_method character varying(50),
    payment_url text,
    gateway_response jsonb,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.payments OWNER TO avnadmin;

--
-- Name: question_options; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.question_options (
    id text NOT NULL,
    "questionId" text NOT NULL,
    text character varying(300) NOT NULL,
    "matchWith" character varying(300),
    "isCorrect" boolean,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.question_options OWNER TO avnadmin;

--
-- Name: quiz_question_responses; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.quiz_question_responses (
    id text NOT NULL,
    "attemptId" text NOT NULL,
    "questionId" text NOT NULL,
    selected jsonb NOT NULL,
    "isCorrect" boolean NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.quiz_question_responses OWNER TO avnadmin;

--
-- Name: quiz_questions; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.quiz_questions (
    id text NOT NULL,
    quiz_id text NOT NULL,
    question character varying(300) NOT NULL,
    options jsonb,
    correct_answer character varying(300) NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    question_type public."QuestionType" DEFAULT 'MCQ'::public."QuestionType" NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150),
    question_score integer DEFAULT 3
);


ALTER TABLE public.quiz_questions OWNER TO avnadmin;

--
-- Name: quizzes; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.quizzes (
    id text NOT NULL,
    module_id text NOT NULL,
    title character varying(150) NOT NULL,
    type public."QuizType" DEFAULT 'GENERAL'::public."QuizType" NOT NULL,
    "maxAttempts" integer DEFAULT 3,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    actions jsonb,
    max_score integer DEFAULT 100 NOT NULL,
    min_score integer DEFAULT 30 NOT NULL,
    time_estimate integer,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.quizzes OWNER TO avnadmin;

--
-- Name: recurrence_exception; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.recurrence_exception (
    id text NOT NULL,
    "eventId" text NOT NULL,
    occurrence_date timestamp(3) without time zone NOT NULL,
    "createdAt" timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "UpdatedBy" text
);


ALTER TABLE public.recurrence_exception OWNER TO avnadmin;

--
-- Name: recurrence_rule; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.recurrence_rule (
    id text NOT NULL,
    "eventId" text NOT NULL,
    frequency public."Frequency" NOT NULL,
    "interval" integer DEFAULT 1 NOT NULL,
    "byDay" text,
    "endDate" timestamp(3) without time zone,
    count integer
);


ALTER TABLE public.recurrence_rule OWNER TO avnadmin;

--
-- Name: reminder; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.reminder (
    id text NOT NULL,
    "eventId" text NOT NULL,
    "userId" text,
    "triggerTime" timestamp(3) without time zone NOT NULL,
    method public."ReminderMethod" NOT NULL
);


ALTER TABLE public.reminder OWNER TO avnadmin;

--
-- Name: resource; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.resource (
    id text NOT NULL,
    group_id text,
    module_id text,
    uploaded_by text NOT NULL,
    resource_type public."ResourceType" NOT NULL,
    url character varying(300) NOT NULL,
    description text,
    is_preview boolean DEFAULT false NOT NULL,
    duration integer,
    file_size integer,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(6) with time zone NOT NULL
);


ALTER TABLE public.resource OWNER TO avnadmin;

--
-- Name: support_ticket; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.support_ticket (
    id text NOT NULL,
    student_id text NOT NULL,
    category public."TicketCategory" NOT NULL,
    priority public."TicketPriority" NOT NULL,
    subject text NOT NULL,
    description text NOT NULL,
    attachments text,
    status public."TicketStatus" DEFAULT 'PENDING'::public."TicketStatus" NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(6) with time zone NOT NULL
);


ALTER TABLE public.support_ticket OWNER TO avnadmin;

--
-- Name: templates; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.templates (
    id text NOT NULL,
    block_type_id text NOT NULL,
    name text NOT NULL,
    content text NOT NULL,
    fields jsonb NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) without time zone NOT NULL
);


ALTER TABLE public.templates OWNER TO avnadmin;

--
-- Name: ticket_reply; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.ticket_reply (
    id text NOT NULL,
    ticket_id text NOT NULL,
    sender_id text NOT NULL,
    message text NOT NULL,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.ticket_reply OWNER TO avnadmin;

--
-- Name: user_badges; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_badges (
    id text NOT NULL,
    badge_id text NOT NULL,
    user_id text NOT NULL,
    issue_date timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    "createdBy" character varying(150),
    "updatedBy" character varying(150)
);


ALTER TABLE public.user_badges OWNER TO avnadmin;

--
-- Name: user_catalog_access; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_catalog_access (
    id text NOT NULL,
    user_id text NOT NULL,
    catalog_id text NOT NULL,
    granted_by public."GrantType" DEFAULT 'MANUAL'::public."GrantType" NOT NULL,
    subscription_start timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    subscription_end timestamp(6) with time zone,
    status public."AccessStatus" DEFAULT 'ACTIVE'::public."AccessStatus" NOT NULL,
    granted_on timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.user_catalog_access OWNER TO avnadmin;

--
-- Name: user_course_access; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_course_access (
    user_id text NOT NULL,
    course_id text NOT NULL,
    granted_by public."GrantType" DEFAULT 'MANUAL'::public."GrantType" NOT NULL,
    subscription_start timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    subscription_end timestamp(6) with time zone,
    status public."AccessStatus" DEFAULT 'ACTIVE'::public."AccessStatus" NOT NULL,
    granted_on timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.user_course_access OWNER TO avnadmin;

--
-- Name: user_course_progress; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_course_progress (
    id text NOT NULL,
    user_id text NOT NULL,
    course_id text NOT NULL,
    progress integer DEFAULT 0 NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    completed_at timestamp(3) without time zone,
    time_spent integer,
    last_accessed timestamp(3) without time zone,
    updated_at timestamp(3) without time zone NOT NULL,
    created_at timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


ALTER TABLE public.user_course_progress OWNER TO avnadmin;

--
-- Name: user_lesson_progress; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_lesson_progress (
    id text NOT NULL,
    user_id text NOT NULL,
    lesson_id text NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    completed_at timestamp(3) without time zone,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    progress integer DEFAULT 0 NOT NULL,
    last_accessed timestamp(3) without time zone
);


ALTER TABLE public.user_lesson_progress OWNER TO avnadmin;

--
-- Name: user_module_progress; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_module_progress (
    id text NOT NULL,
    user_id text NOT NULL,
    module_id text NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    completed_at timestamp(3) without time zone,
    last_accessed timestamp(3) without time zone,
    progress integer DEFAULT 0 NOT NULL
);


ALTER TABLE public.user_module_progress OWNER TO avnadmin;

--
-- Name: user_quiz_attempts; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_quiz_attempts (
    id text NOT NULL,
    user_id text NOT NULL,
    quiz_id text NOT NULL,
    score integer NOT NULL,
    passed boolean NOT NULL,
    attempt_date timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    remarks text,
    submitted_at timestamp(3) without time zone,
    last_accessed timestamp(3) without time zone,
    status public."AssessmentStatus" NOT NULL
);


ALTER TABLE public.user_quiz_attempts OWNER TO avnadmin;

--
-- Name: user_roles; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.user_roles (
    user_id text NOT NULL,
    role public.role_enum NOT NULL
);


ALTER TABLE public.user_roles OWNER TO avnadmin;

--
-- Name: users; Type: TABLE; Schema: public; Owner: avnadmin
--

CREATE TABLE public.users (
    id text NOT NULL,
    first_name character varying(100) NOT NULL,
    last_name character varying(100) DEFAULT ''::character varying NOT NULL,
    email character varying(255) NOT NULL,
    phone character varying(15) NOT NULL,
    password character varying(255),
    auth_provider public.auth_provider_enum DEFAULT 'local'::public.auth_provider_enum NOT NULL,
    provider_id character varying(300),
    gender public.gender_enum,
    last_login timestamp(6) with time zone,
    created_at timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp(6) with time zone,
    image character varying(300),
    dob timestamp(3) without time zone,
    bio text,
    deleted_at timestamp(6) with time zone,
    location character varying(150),
    "createdBy" character varying(150),
    "updatedBy" character varying(150),
    timezone character varying(100) DEFAULT 'America/Los_Angeles'::character varying NOT NULL
);


ALTER TABLE public.users OWNER TO avnadmin;

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
01cfc445-72d1-4ae6-a634-8cac4379c112	31897757885b4a10bef1bd64a3fd1dc650d12007621e1a8219423f223bac8367	2025-07-29 06:05:04.738297+00	20250729060502_fresh_migrations	\N	\N	2025-07-29 06:05:03.105413+00	1
\.


--
-- Data for Name: activity_log; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.activity_log (id, "userId", action, "targetId", "createdAt") FROM stdin;
b6e36ad1-670a-4521-b514-4d957644bf49	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 06:27:34.304
762f96ac-a290-4f85-abbd-12f637aa418d	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 06:31:35.206
d1532f06-f434-4aeb-a0bc-ab477365111a	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 06:40:21.406
ce498b52-df0a-4f25-b3b8-0a779d573989	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 06:54:31.909
005c0af7-9af3-42a0-a62e-31b422b15aaa	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 06:57:36.69
560751f5-ac29-4932-b31e-37afc9e54caf	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 07:00:05.101
cbda38de-1605-4a4e-a7ed-0c01ff6bd752	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 07:02:42.706
abab683f-6a26-4f93-a7de-bfb3aec120e1	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 07:28:25.808
c51ee3dd-0500-4f8e-bf8b-d9a127ae2c9e	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 07:31:58.009
6da3a7f4-c889-4b57-a389-66dfe8270f7d	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 07:34:03.304
22513f26-3917-48bd-9852-252e517fe313	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 07:34:46.202
682f153e-4e21-4e79-8f30-0fe94bb014f1	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 07:37:29.105
406e1a3d-9f8f-4b9a-bb0e-5194f04f4e2d	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 07:42:51.001
2cc1e031-9fdc-4b4c-bc45-3c0bf47b9d59	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 08:22:40.107
31cd7460-2207-42e9-aa43-e216bff11c39	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 08:23:15.803
d73d9292-ac61-4392-b333-4f0c1202eff9	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 08:23:52.299
411c718e-f411-4596-b2ea-9b08893184ef	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 08:24:13.403
9f96e6c2-107e-437e-a6b1-b495270935c9	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 08:49:19.004
ba53d7fe-2774-47e1-8e51-1ed4c810cc28	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 09:06:14.708
ce7401ee-afdf-47fe-918b-67a6f7000a66	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 09:17:33.912
a8a2f055-eaff-4f04-a6b7-ffd00791990e	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-29 09:26:33.708
9d6b98fa-ec4c-4ca4-b181-6100e7e9db38	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-29 09:41:03.113
14943b12-91de-400c-ac1b-0cf5fbde89d8	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 09:51:39.484
fdc5a013-f30b-4ae7-bd96-8b52dfc31cd7	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 09:53:11.385
39aa7af0-99a0-412b-b4dc-8b9d852bf72a	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 09:54:40.278
77b126cf-e829-4c6c-865f-75f62e9faf77	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 09:56:24.183
1b9b9c7a-31f5-48b8-9036-0f84632685ee	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 10:06:04.682
d06200fc-4644-4704-a708-9898ff3c4a8e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:07:10.691
426b19f8-b0f7-44d7-b8be-6c8f9ceb4501	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-29 10:09:25.686
ede680f2-eecc-4e5f-a71d-a5bc80813ed2	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 10:12:14.484
fbebaf0e-4bbf-449a-91b9-05c83d6b2ca8	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:12:46.587
995b2a48-30c2-47c0-9e14-2bc12b64b875	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:13:00.286
e797a4d6-caa1-44ae-af11-d19757c81d8b	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:16:19.884
e1fadabb-302e-40f4-acd6-fa776fd8d8a6	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 10:30:01.197
f29c5c31-155d-4569-96fe-c45fa7fc0587	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:30:43.882
96b53381-727f-4225-8676-2e540ad70a42	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 10:31:22.684
233494fd-0887-40e3-8c08-9d4c56d4a85b	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:32:17.191
02edef11-847b-4d60-8971-3163e9640160	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 10:32:50.292
f862cfc9-81fd-4054-956d-f6fae7efc865	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:33:27.391
77251f3b-78d7-414e-9216-4d7e6556c3fe	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 10:35:44.388
22808007-9b1a-4758-aa36-a8ac9754d521	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 10:52:48.754
3f835d2c-9a20-467a-81a8-2431516a4449	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:53:29.48
06a21247-e3a7-4489-a589-5ae45a69559c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 10:56:39.817
d804b545-8075-4573-a9d2-d43176ce0a33	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 10:58:43.122
c93250a1-e2ed-42df-b63d-4df68c4932fd	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:03:28.215
f757be05-7be5-4b0c-9bc7-a156843c49cc	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 11:04:20.61
fa89e89b-834a-4843-bc0b-2b84326f48c4	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 11:05:01.31
80d4e913-a0f2-4f7c-a639-57942aee17a0	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:05:25.405
f929f211-9751-4e93-b5f5-9e6d4368f17c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:06:29.51
bf01e38b-6c4e-4d03-92a5-e2df226e6a8f	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 11:06:49.916
fd435c6f-2712-4eda-a5af-0efadb49f96c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:10:40.617
06f675a2-0fd6-4fb1-aa87-3dfb397c6c98	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 11:12:06.408
760689e8-ad5f-45a1-9968-272b3805ade9	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-29 11:12:46.718
655d6bd9-f09a-4c3f-aba8-f167812e477e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:14:09.207
8f74d4ec-c7e9-46cd-b090-9e35207d1aa8	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 11:16:59.015
cc9064c4-2073-472f-bda9-c7be02b70758	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:23:16.207
beedc5eb-ea0b-4739-95b7-c05dd79579db	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 11:49:37.435
3e5da4eb-7b4f-42b5-a02d-8baf108cc4f7	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 12:18:42.536
c08c9446-a012-4121-b31a-24ec9c9bb5ac	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-29 12:39:44.734
6b5b95af-5440-48cc-a720-713a23dbfe53	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-29 12:40:13.029
1f0b1d0c-ea06-4bad-afc1-1f1d07c93a28	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:01:10.688
d2597281-eaba-4444-bfdd-1aa1a6c95747	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 04:02:30.285
3f00c5b6-a8c1-44e3-8a6c-d11c6ac35af6	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:03:51.884
0a24313b-18ab-416d-bae5-872d5eb91c40	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:08:49.279
162f6823-34c5-4e2a-a5a2-8f2670d65531	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:14:18.582
c5e887ad-6929-479b-bac3-69a56ba2576c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:22:37.278
a50b4127-67fe-43d5-bbae-2e2bb1345c87	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 04:42:21.684
52fca004-1cdd-4df5-869c-e4ecccdd8289	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 04:57:53.287
df2dd8a4-ba27-4673-9f60-804d245f8cf1	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:05:51.679
8e5e322b-4e36-46f6-beac-c2713c12c500	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:25:42.878
a4ae42ef-2bd6-48d7-97a2-cf61d35085c2	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:33:10.183
ecc09758-9abf-4dc4-a538-c72827d7f31b	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 05:50:52.783
35befae7-2bd0-47e5-97f4-ab8deec0a60c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:52:52.58
350034db-6e3c-495a-9ca7-2319f27a0a78	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:58:39.984
687621ef-9ae4-4b9a-815f-0e0ce33242c5	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 05:59:57.583
e2427500-bda9-4eba-8673-621a1d8ab65a	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 06:01:15.584
0b22c123-df4c-4030-93d5-3c904242fa32	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 06:05:08.674
965b38e5-1b47-427f-8c5f-db6b08d3abae	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 06:20:19.748
5c0963a9-e93e-4aa7-8539-af8efa740537	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 06:20:54.247
082e2636-6d1d-4fa5-b93f-e2e117d6b3e7	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 06:38:35.246
d8a8d283-9932-4dbf-be43-35204df3da56	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 07:07:08.516
fa49a10d-ae46-49bf-9feb-c1b7843bee60	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 07:09:15.72
5965db9b-5a77-4fc1-948f-5bc96fe17d04	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 07:55:53.848
8675175e-cb45-4612-9df1-f07effdeb79b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 07:57:25.689
e2db2ab8-dd0d-438e-bbcc-8eb7b006661a	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 08:00:57.799
b2b91d93-d20d-4c6b-a363-2fd32290568b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 08:10:18.492
c0dc305f-a2de-4ab1-8414-da5b94bf9d4d	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 08:44:24.16
b49fe740-e464-4515-81e4-caff1a5cb3a9	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 08:51:33.609
a1331d11-0ca6-4a75-a962-e328a415acde	8da2cf83-c9fd-4a16-b3e6-5d9342411941	USER_LOGIN	8da2cf83-c9fd-4a16-b3e6-5d9342411941	2025-07-30 08:55:34.255
ff0023fc-69c1-4462-af15-1f8cfa06d355	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 09:24:21.36
796ea6a7-5cf4-47ff-8047-0541a2a2bde5	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 09:29:01.666
63c59739-4818-4703-a37d-214c020d264f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 09:31:38.87
bb87826c-0dc6-4908-a40d-68e0269af90d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 09:40:44.463
90c987b4-0945-42ab-a084-e36644f8dbb2	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 09:48:27.575
4f35203c-21ca-4907-a5fd-f73505263879	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 09:49:44.162
e292350c-a8d9-4b4c-be09-9481812a51ec	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 09:51:33.975
9f11bbae-cd9a-4d5b-9628-11413436797c	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 09:54:46.97
09c42643-91ab-4645-8027-53039ec9943a	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 09:57:36.464
12b16c3d-654b-4a9f-9537-9e17e10b2254	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 09:59:51.276
73cf1617-f8ea-4974-9e3f-ce89bf3ef5c5	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 10:00:37.977
2f760024-50c7-4bec-8999-88cb66cab763	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 10:01:08.272
fe3772bf-4062-4f80-8ae3-478002c0d6db	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 10:10:59.174
72e62b54-82aa-48e6-88eb-9bd7023cfe55	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 10:12:58.267
6b103ea2-76c4-43b8-8832-4a0358e06ab9	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 10:17:47.066
542ceb89-b325-4d49-a76b-a25c3e5facbb	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 10:18:48.367
88dac327-1d14-4c03-b717-54f3c45a4d00	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 10:19:29.365
0d755648-af27-4b4f-9fc2-0732d7d20e03	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:01:30.867
be1638a7-1026-44d6-b952-868b36d3fa70	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 11:08:16.966
b652b104-d17e-49e7-af98-9bfd805f68a4	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 11:08:35.712
efea7ffa-8c2a-441e-878e-fdb14c1bec8a	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 11:12:04.476
d8e66b4a-0fdd-4568-be41-47bba5f5af52	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 11:13:16.772
adf6259b-566a-4419-b6ff-63a290d761fd	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 11:18:23.774
5f0aa8a8-cfa1-41f4-8d8d-bc80cd81282f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:20:07.666
724b1b05-07b0-4025-b29e-89a977d3e071	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:24:19.376
7c4a4f45-afa7-4127-99d7-77ae06e85b64	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 11:26:02.958
e074e1f1-fbf8-4c70-a2dd-d5a78e6e09b2	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:30:11.347
a238bbe8-eede-41c4-b2f2-ea00ca128313	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 11:44:47.259
395ffc5f-c43c-40e4-970e-7b927a2ccd97	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:49:00.25
8dc4be62-5f60-45cc-9f5d-a06f6cc4e10b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 11:54:06.156
f2d2c869-872e-4d75-8f95-ff92bbffc878	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 11:54:55.357
90d6b0c9-6342-4694-b69e-d83155f83e51	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 11:55:38.352
4996149e-f4b3-499d-9623-17bce425d08f	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 11:56:27.95
405ac552-609c-4208-919d-4e17f5d6d1a9	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 12:04:14.058
ddcccf97-8d0f-48ed-a199-adf15fe21c4a	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-30 12:06:43.467
bafa6ebf-86db-4054-a217-2e3d6dd8560e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 12:12:16.152
b4d1321a-672c-498f-bcca-7d9846477211	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-30 12:14:11.048
4d422c94-aa83-4780-8fa4-58b4581d9232	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 17:23:40.272
cb481ee7-7aab-47f6-afc0-721309f3e411	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 18:51:54.265
e4c58fdf-ba84-4535-91ba-79a19da385e3	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-30 19:07:15.574
3cff30de-dd4c-48bf-89ad-1de39e548b3f	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 19:08:25.065
4dcc6c4b-48e8-458f-803e-70e48cc42511	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-30 19:38:29.701
fbe788fa-ae0f-41ba-a97b-ec5a4992b7ea	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 01:41:14.126
3e65d39c-9e36-47ad-a7c5-99c0484913af	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 04:08:31.758
1c4dc951-ac1e-4953-be13-db164da317ac	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 04:17:18.849
1dab5e59-7f5e-4aca-8ae7-ee8ca387863c	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 04:46:45.946
52ae8edc-184a-4a2c-be49-88fc08ffcb53	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 05:03:11.146
1b85f1bc-4aa8-473e-8eb2-4c16f17ca418	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 05:08:49.049
2b4b171b-e0ea-404e-9d59-0801920dec27	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 05:22:20.851
f75022c7-a6b0-4efa-999b-c6dcd6867624	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 05:32:10.956
4f2e4e64-ed9f-4f52-91e0-bf1373432c8d	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 05:35:02.169
1be894eb-a916-4b00-8bc8-629b0f422f0d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 05:36:56.183
74dd7739-17d4-4aa3-bc01-809bc752953f	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-31 05:37:25.051
5535cf88-8778-468e-9893-ee7ff4afce02	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 05:38:28.657
e8ff2c9b-ca37-43f6-b374-27e7f3bd707d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 05:38:38.248
bf367d85-4193-46b9-a6c0-9bcc346d8351	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 06:17:02.059
dd160ba4-c8ac-4674-b07b-315feefb5ac7	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 06:36:32.053
6caa801e-9c52-4981-96ee-e77d03d2bd63	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 06:56:28.774
0485156a-2c7e-46eb-abdc-9063ebff485f	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 06:56:56.981
f6f956c3-df6d-4f25-841a-ae4d5716c4a6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 07:01:56.477
90b9b7f9-305e-4799-b915-b937b276515e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 07:03:22.773
c7de6249-7279-4e5b-8a02-972393637f51	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 07:14:36.217
c765ced8-edd6-43bc-82b3-fe624805bbcd	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-31 07:15:02.128
f1963322-e569-46bd-a9a6-b3a45550369f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:10:28.479
c4a79a25-e7ed-4e5b-9c20-c0774656e7e0	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 08:10:49.279
6d4ccffe-5aa4-4029-be32-ffe030b1a5bf	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 08:17:53.571
0b96e010-6ec9-4184-9fde-c117d82835da	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:19:08.373
773c08d2-cc01-4fec-a18f-e7a367515f27	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 08:23:42.975
5c0d5dc7-8f1e-43fc-af97-ccd6f9f2de2d	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 08:24:45.871
0751719b-861b-4d40-b78e-98f6ac54fbac	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 08:25:59.173
6fbb58b6-6135-443b-81ec-85bdd97bcf7d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:32:03.578
4eb9efd7-66de-4d1e-ad9c-46ef06db648d	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 08:42:00.868
66739596-feb1-4edc-8b0d-5b120374f7b2	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:43:05.379
ec2c7fc2-95d8-4481-a795-fd23c638d423	821782a3-a822-4297-aeab-66cf03550bec	USER_LOGIN	821782a3-a822-4297-aeab-66cf03550bec	2025-07-31 08:48:41.63
611bbc63-c156-4a3e-b621-390407d9c795	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:52:07.969
409f4a36-1319-4cf2-b3b3-d6386cae792f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 08:55:46.227
137dd76d-bb20-42ff-9718-e829cf8394a5	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:06:12.281
6c2f6125-4041-4649-bbb0-bf7f79f1b6ae	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:08:44.969
03dfce31-145a-4eb7-9429-a211263545df	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-31 09:11:03.475
4cf4bf9a-0544-42f4-9d6d-938a289c6ed1	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 09:12:23.211
cb53e34d-9f68-4368-ad0a-8b79b84a19bc	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:15:39.05
119b7fc5-c8d2-4b35-bb34-11626d5aa73a	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:34:08.73
72ffa743-3189-4e04-91f7-5ad3d83ff20c	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:50:51.718
87c1e74d-8bea-4405-95de-ab84da4fee28	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 09:51:19.975
51537ada-984a-4201-874f-83162b9669fd	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 09:53:07.171
43bba677-8935-457f-bf5e-7174836d2285	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 09:55:00.112
8e5a3164-7b4d-4edb-870c-f99b1d0d78ac	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 10:03:43.513
3cd37c6f-b3eb-4ae5-b54c-2da83b508b49	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 10:13:01.514
9e645c9f-cebd-4035-bc34-e971dc691ff6	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 10:19:15.221
e33bb9ab-68d2-458d-a97e-b053ee099b0e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 10:23:13.72
6275b7b2-63c2-4dc5-9c82-08e28a87936b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 10:31:39.018
6b87349b-b4b4-49e0-9bc2-487b32544710	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 10:53:13.969
ffaf5454-e789-4969-b646-8a8b75e9e552	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 10:55:33.668
8dcc7191-6f7f-4db9-b717-d9bc61b73c6d	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:00:01.365
4c4fc6ed-b2a7-4299-9907-caa3683cdb3d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:06:36.068
bebb722c-cdfa-4186-8d8d-0dac041371b2	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:10:02.966
556c862d-d71b-4472-8e53-1cad3b869126	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:14:25.47
981be780-afd7-4ab1-bfb2-ddc3a2f3c8ae	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:15:16.57
694f0907-26b8-404b-a91e-a54242ad68bf	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:15:46.568
5726af84-70dd-4e01-b5b1-e7f6a64b9fcd	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:22:26.067
bc34b9c9-e266-48e8-a7e6-d91e1bfee928	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:31:31.567
868e4b8f-ae3d-465e-8837-143b3cd7c1a1	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 11:33:32.966
5dc4ab07-b6b7-4a00-9227-75b017878759	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:35:56.567
a70de807-1cad-475d-90ae-3543136853b3	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-07-31 11:39:05.98
90a7b2e3-fed7-4c28-ad6f-cec27d7b3bbd	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-07-31 11:39:21.277
7f27fb6e-4429-436d-a6c5-1102c97f191e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:39:33.664
d6578bdc-b015-45b3-a5c8-b7959a9b868a	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 11:41:59.464
79ce0d8f-08cd-47d4-b494-8c37f9add60d	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 11:45:03.271
440a42dc-47f4-468a-8ce8-408eea512a28	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:46:41.672
98149424-64d1-4af7-939a-a791f7771f5f	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:48:55.573
93d811a6-ab08-43bf-9f18-e76df7f45dee	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:51:23.968
c61a826f-c2a2-4820-94a6-6e2963b251b8	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 11:54:01.532
e640af85-c334-409c-b97a-22481af292e4	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-07-31 11:54:13.632
4be65a0f-1eeb-4824-8535-c42783f23391	cae3dc9b-7d0d-42c2-a792-03571a3efe0a	USER_LOGIN	cae3dc9b-7d0d-42c2-a792-03571a3efe0a	2025-07-31 12:04:15.055
d8be6ca8-4033-4829-9420-aa1d3effa3db	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 12:06:11.632
9c3b76cc-8ab2-4257-8d09-62de94f3f1ab	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 12:12:36.928
c08a92c6-63fd-4501-a48e-e48f20dd1a17	4c4cfde2-4540-40ea-acee-8d274f20f800	USER_LOGIN	4c4cfde2-4540-40ea-acee-8d274f20f800	2025-07-31 12:18:22.155
71b43992-cd22-48ba-aaf1-6d3672a9247d	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-07-31 12:18:47.735
d6f66223-ef56-4268-acdc-cb7c175db9a0	b1936e0d-9d9c-44da-92c6-ae54bf308630	USER_LOGIN	b1936e0d-9d9c-44da-92c6-ae54bf308630	2025-07-31 12:20:39.631
302130a1-54db-4d75-8fcc-c798fa7aac05	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-07-31 12:21:37.031
d36ad052-08d5-43b0-8728-27a665467f3a	b1936e0d-9d9c-44da-92c6-ae54bf308630	USER_LOGIN	b1936e0d-9d9c-44da-92c6-ae54bf308630	2025-07-31 12:22:24.328
7168b4ec-c3d4-466f-9ca0-af2ff1cdc58a	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-07-31 12:25:52.334
91198c87-cf11-4017-b8de-6168abfa03ef	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-07-31 12:26:06.33
c847a719-2f62-4f86-8de6-a5fb83f87707	b1936e0d-9d9c-44da-92c6-ae54bf308630	USER_LOGIN	b1936e0d-9d9c-44da-92c6-ae54bf308630	2025-07-31 12:28:04.346
4127cc43-ff30-48dc-895f-a15a91dfee48	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 12:29:17.239
face22d8-66fa-4ab4-acbc-093f94aaf614	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 15:14:25.716
83574050-900a-4029-9f27-88cc3d26f650	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 15:15:26.718
934f2d0c-ae21-4284-88ec-d6658bae2fcc	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 15:18:11.014
4b5db839-96ba-4a93-bc6d-fe4b9c0fa7cf	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 15:28:48.718
877e01e4-18b5-4231-a758-ed711820c12e	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-07-31 15:33:35.93
be491663-dd2e-495a-9501-fe8f1178f06a	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-07-31 16:36:53.76
36f5c8e6-24ae-4226-829b-f70587d46df0	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 03:56:02.073
ef4a242b-8a7f-474b-b8c9-606b594bdf99	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 03:56:48.773
e11fcdd3-78f1-4303-9c12-62cd0a7ff6b7	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 03:58:11.17
f2295aa0-5041-471e-83d9-b344b0cc6de6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:03:56.472
6f462977-8e87-4536-9bfd-f62dd0594462	b1936e0d-9d9c-44da-92c6-ae54bf308630	USER_LOGIN	b1936e0d-9d9c-44da-92c6-ae54bf308630	2025-08-01 04:04:38.268
eb77e4da-e30d-46d0-bb07-42c3ea2a0f6e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 04:05:51.565
5a0dd788-6e70-4a68-95df-4102b7573369	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-08-01 04:15:50.272
22af0e2f-c51f-4296-8d7c-312231af0a30	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:30:50.765
28cf15e3-9312-4240-863a-eb697f57cd0e	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-01 04:35:31.368
fa7ac3a1-b4ac-417d-bc68-f79bf51534b7	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:36:21.267
70321ea8-a5bd-49b2-bd19-68f92063269b	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	USER_LOGIN	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	2025-08-01 04:37:34.577
eef7a462-b756-4e39-8450-af7eeb389842	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	USER_LOGIN	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	2025-08-01 04:37:50.474
fd42c4f2-9897-427a-91d8-79a27304e329	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:38:00.966
cd4c0d3c-de7f-49d3-816b-9ece8292b1a6	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:38:31.968
b246f3f4-d860-4e05-a5b7-da2d10746eb6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:40:13.467
b52c8373-258d-4391-a5bc-b5121273c01c	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:41:33.766
f5f75f50-8179-4e13-b3d2-068a91e2022d	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:45:43.451
01ce90c6-0b1d-40ed-a634-a58455cc858b	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:45:53.918
72bfbf4b-17a1-4944-835e-0d437b4098ed	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:47:16.937
e689432f-97ab-4a1c-a6d8-0996d19f7992	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 04:47:35.149
db1471d7-beff-449c-acc5-9ed432de470c	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:47:49.749
63fcab41-a687-4e5c-9585-43e7176bd76d	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-01 04:49:09.14
9f0bb7ac-fcb6-4198-bc60-bd4327dac38b	46626712-c9c2-41ff-ac4c-36f8ca86ab59	USER_LOGIN	46626712-c9c2-41ff-ac4c-36f8ca86ab59	2025-08-01 04:52:35.136
210e4a6f-2896-4dea-8ddd-9e04d754490c	46626712-c9c2-41ff-ac4c-36f8ca86ab59	USER_LOGIN	46626712-c9c2-41ff-ac4c-36f8ca86ab59	2025-08-01 04:53:30.549
f5c49cd4-d3b1-439c-a0fb-502b79adc749	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-08-01 04:55:31.046
4ac7fc58-0b75-4b6a-8220-af435ce201ea	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 04:58:37.145
a3a7af25-bc47-4b6e-8a44-85b7482429b1	821782a3-a822-4297-aeab-66cf03550bec	USER_LOGIN	821782a3-a822-4297-aeab-66cf03550bec	2025-08-01 05:03:12.646
38b0f0a0-35b6-423e-8aad-3ace187d5555	821782a3-a822-4297-aeab-66cf03550bec	USER_LOGIN	821782a3-a822-4297-aeab-66cf03550bec	2025-08-01 05:06:26.843
ad26362a-8365-4291-8613-222be0373bf3	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:06:59.939
5c33b24b-a34d-47ff-901e-dc87ab9976e7	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:07:55.343
60c0b867-c3de-481f-8dd1-b4a58f968414	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 05:08:04.542
c3492b52-32b5-4223-a032-98fd1c5143a9	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 05:08:40.542
2fb82c83-62aa-4b1b-956c-ec2b594552c3	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:09:20.941
b807ce28-0b0b-4d8e-abea-dc1ca4cb9b36	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:11:31.645
056d8c6c-015b-4c5c-bd67-16cee2746441	dabd8330-857f-494d-9210-7e5dd0855930	USER_LOGIN	dabd8330-857f-494d-9210-7e5dd0855930	2025-08-01 05:13:06.146
dc6c08c3-5669-4006-99cc-7b1bfc48e9b1	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 05:13:39.247
5d375adb-b845-4a47-8d02-ad5559acf943	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:15:44.138
949fc57c-1b82-4438-bb92-da2a747d4157	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:16:23.837
0a6e8687-8a00-4988-ac04-27c8c867e2e7	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:16:39.244
68689799-4fc4-472e-b177-ba17f4b0993a	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:16:58.545
107ac92c-aa1e-4992-b1cd-001456472e3d	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:17:41.737
dfbf3f28-5c17-44b7-a47b-4d56ee2969b6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:20:17.348
3f5930b2-37bd-4a0f-a716-5af343ecad60	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:21:32.648
cc642579-97e9-4c8d-bb82-848a002cd139	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:21:34.745
fc61dc95-410b-43a5-9687-ed8e0e730646	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 05:26:13.641
ee067c24-0471-42db-95f5-6b0014d33065	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:27:39.938
f403addc-4bd3-411e-93c5-afebce131e5f	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 05:31:25.439
4a26b05a-4a06-4769-9e78-69e9cd6eaf88	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 05:31:49.948
b355d11f-44d1-4873-8c8c-91c7e7c88028	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 05:32:50.734
8f97bce6-6592-4ca7-a854-d18b38e31e2e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:35:21.844
0eb08a22-b46f-437a-b1e6-df7269e5c2a5	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:36:08.642
ed28e4de-345d-4318-973b-f05acfb1f2c4	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 05:36:39.444
efba10a2-903e-4b3c-98ac-b786d4967142	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:36:45.843
dd6e8423-ec3c-4547-b1fa-fdbbf8447091	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:37:19.248
38300930-ec32-4ea8-86be-564c9e422cc2	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 05:44:53.439
791183d0-e4da-4b9d-af22-4910aa3650db	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 05:56:27.543
c3911c2a-e911-4cab-a9ec-c7496a29b7bc	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 06:00:41.145
91c78180-fa88-4127-8d1a-a8a25b84c425	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 06:00:49.844
908f690f-0331-4c64-ab07-adb04d822b0e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:02:41.916
a7b2fac3-d85f-4775-ae3b-b72517c463f5	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:04:23.611
10f9f4fd-a2db-4c77-b3f6-7e8f4741f682	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 06:04:34.914
03b4b9a3-d1a4-46d7-b7e7-1824bb2c0ed4	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:04:44.715
3b97e7ac-3499-419f-a8f7-330d1e1560c1	3bc105a8-a80d-453e-9758-a15b7dccfaff	USER_LOGIN	3bc105a8-a80d-453e-9758-a15b7dccfaff	2025-08-01 06:05:11.311
fd302c76-402d-4e4d-9b12-bd290ed1ee6e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:05:17.707
f1dd3eb2-14a5-43f2-bd14-65292c0dd62a	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-01 06:08:35.317
6af546dd-f01d-44db-bdba-71af8cfd0673	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-01 06:17:46.814
0466f912-0df7-46d2-8d7e-d2d93a2e3de5	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:18:40.207
2691669f-6add-4781-8fac-abb15d068d13	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:24:44.114
8aa8619d-43d4-435c-b5c1-5ca7dbff9177	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:27:44.814
47a386af-f611-43fe-a744-f9a2d95cb8a4	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:28:08.112
7cca40c3-00db-4da6-a698-1be7cb1d4304	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:31:30.407
af6a1e8d-38b1-4355-bd80-88990de77d52	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 06:50:11.817
70f2588c-7978-489e-aff7-877085cab08b	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:51:56.814
70f755d0-1d4b-4788-82ac-4040e74e5f19	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 06:53:10.007
e4709b95-07b9-4ceb-8c12-f172927299d0	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 07:01:40.609
277d9a62-4818-438d-93cc-30c361de4664	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 07:05:13.518
40d7a5f7-44bd-47c2-bdf7-d97549d9b57f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 07:10:33.407
24c54b4a-ac64-42e2-a67e-4cf035376431	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 07:11:33.108
910ec688-afca-4c79-8189-ef8ea2783724	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-08-01 07:22:26.513
9e8000a9-2b64-41e3-934e-4ec71ac3d924	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 07:25:12.909
1953c140-5435-4c60-a816-314a798018b2	821782a3-a822-4297-aeab-66cf03550bec	USER_LOGIN	821782a3-a822-4297-aeab-66cf03550bec	2025-08-01 07:26:56.011
7bb6a3c4-8963-41cf-8a0a-ce3afe296667	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 07:27:26.315
fc42defa-d386-4850-bf8b-8eabff4faf11	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 07:47:12.306
67f5215d-4e29-428b-8c9b-00eff2fc97f3	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	USER_LOGIN	b1a8a301-2f87-4a55-8c60-62e0b39fa70c	2025-08-01 08:34:12.782
57bbc7ce-391a-491f-b456-d0b6ca2a53ac	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 08:42:06.784
c81f195f-ca0b-4cba-85c6-5772d9f5cbe3	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 08:44:54.078
85f67c18-4a6a-4dc3-ac8f-46994ce00d37	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:27:39.586
50895ec6-58ef-4201-919d-a07cfef8b974	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:36:21.082
0d8b54b7-31cc-41f0-99dc-a2e725c1ea26	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:51:39.888
22fecb79-4b78-4a85-addd-7201acb542a0	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 09:51:51.276
de62e741-b953-4779-a266-19e09104bb7f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:53:12.98
9bbe3348-1064-4972-9f24-ff7609487854	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-01 09:53:42.582
1f853855-f570-4432-93bd-4072f451a294	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 09:54:05.976
c3f247b1-fb0c-4865-8765-68a1893b4edd	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:54:14.28
1eabe91f-dc28-4106-9b5a-97748564f03a	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 09:54:29.286
283fefa1-e738-44d8-9728-b3673c8c31d3	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:54:32.376
10846f46-1111-41cf-8506-b5cdf7c1a40e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:55:03.684
7f48b189-ba2e-4e59-97d2-c6ff3ac9b2d3	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:56:03.98
543dc26b-7017-4615-93c1-4022966bb3a5	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:57:59.677
ec96e308-9554-422b-8294-1b70f507305b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 09:58:54.576
dd96ce7e-1388-4263-aded-1bed30485742	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 10:05:20.286
0118443a-1818-4996-bb51-cd288303a323	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 10:14:34.386
6f7cc1b6-32dd-4c8a-9386-c335f98bf0d6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 10:16:14.688
c8129fa9-810a-433b-b56b-0b1adaebe15e	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 10:17:11.779
f9cf98d6-ce48-462f-8eb8-9852eaddc06e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 10:59:45.575
34ccf0c6-011a-44b7-aec6-95fbb37f7443	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 11:07:54.942
55e139cf-b7e0-4bd7-8d7c-11addef9c1a9	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 11:08:37.217
77db53c8-dd0c-4382-b7fe-1e213885dd97	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 11:12:16.284
b59f4e40-ec9d-4a43-9fc3-75854fa90219	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 11:12:43.573
ce83f37c-9c49-45a1-9ea0-ef59e0405e58	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-01 11:14:38.282
d9630cbf-3597-4853-aa61-496a95d603cc	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-01 11:15:30.575
ee9fb8d7-c65a-4423-a410-c1729b4be91d	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 11:17:31.976
7b79e9c4-95a5-4133-bfb2-8d71ea5ed170	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 11:17:57.176
2ba26adc-0996-4198-b905-ed6551f7ac48	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 11:18:26.477
2654fcd0-2e9d-46bb-9db2-093231eba2a3	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 11:19:06.386
2aae92bc-355b-4c27-b38d-068e133e85d1	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-01 11:33:52.957
33e69a40-24f7-4867-b86c-127dc005c3a4	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-01 11:50:22.585
0b089d49-a462-4c31-bf10-5a5c2a8f2494	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-01 11:53:25.382
ac887fe7-f433-4e78-ba5f-32631978228f	4cad7df7-af75-491b-925d-3361386e58b0	USER_LOGIN	4cad7df7-af75-491b-925d-3361386e58b0	2025-08-01 12:12:20.279
b9081d6e-db5a-4ae2-bfa0-a5710399997e	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 03:58:26.372
fce4584d-c02a-42eb-b6cd-24432f79dd6a	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 04:43:47.064
5e508b20-fc0b-4665-97b5-c8162cc39abb	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 04:58:38.064
bfc6a444-21e0-4669-a2fd-df3ae41fb24f	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 04:58:56.357
35ff3b37-f1a2-470b-955b-8bb624ebd572	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:01:09.057
e339776c-3bf5-46f1-89bd-17a5378aba85	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:02:01.557
bc97bb5b-c1cc-426c-9b1c-4c7b46b7fe29	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:17:12.76
799bbc2c-7525-44e2-b46c-398e760dd1d6	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:24:15.166
b8f093bf-e091-4158-af26-b11706ba7afa	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	USER_LOGIN	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	2025-08-02 05:24:31.263
3e673770-502b-4bf7-96b9-7b2febd5e60f	46626712-c9c2-41ff-ac4c-36f8ca86ab59	USER_LOGIN	46626712-c9c2-41ff-ac4c-36f8ca86ab59	2025-08-02 00:03:25.722
d60c8262-a224-462e-a4b1-19eb4a2515c3	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 05:36:23.594
4e9a742f-ff0a-4a50-8f35-0d9d221756a7	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:38:27.452
18d5ee5c-8c57-4533-be93-953582adb851	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:41:12.256
b90a7295-a870-402d-ac43-ff4fe89e863b	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:43:27.753
4078cf10-4a98-4844-bd28-c7ba14d876c4	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:46:30.964
f31dc4a3-6614-404e-99e7-dc0820aa64f1	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:49:15.461
1b5c1798-b846-4c04-81ad-7241bc3b15a1	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 05:54:03.929
30d4efc5-d6fa-4f38-b531-092b08421f9d	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 06:00:56.863
dad667c2-877f-4aff-95e5-57bf87e48ef2	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 06:11:08.657
73f4f2ad-ca42-45d5-9f4b-3b06db184dea	46626712-c9c2-41ff-ac4c-36f8ca86ab59	USER_LOGIN	46626712-c9c2-41ff-ac4c-36f8ca86ab59	2025-08-02 06:12:49.96
82c33318-ca77-4f72-86dd-0eb6a7462fed	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 06:13:38.66
73570e12-f087-4c8b-8b2d-d9f10e5530be	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 06:28:42.853
b4bf2d72-2d4c-435d-9191-cf1d097e2610	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 06:44:54.953
12648f09-9017-43fa-ad92-6b4a86f1bb29	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 06:48:59.655
9a4b43f1-2c77-4261-bf40-54612b26fe94	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-02 06:54:18.255
dc8387bb-bcdf-424d-a13a-e6986704b893	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 06:57:43.062
58f29fc9-4db1-46e7-8387-5b16a2b63cdf	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-02 06:58:14.66
b49638df-966d-4855-a5f9-597094ec5f78	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 06:58:16.955
abe2527d-9704-4933-bdfc-315ede336d59	9812918e-cf74-4192-a780-709c58713c5b	USER_LOGIN	9812918e-cf74-4192-a780-709c58713c5b	2025-08-02 06:58:32.958
85e24d29-a8c2-47ad-a73a-ad7ecb621d6a	c95ecf19-a941-46d2-a97d-937fcb6dcacb	USER_LOGIN	c95ecf19-a941-46d2-a97d-937fcb6dcacb	2025-08-02 07:00:29.063
5dc4fc19-234a-41e2-87b4-ed1493ec52c2	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-02 07:02:26.555
14552525-f7ca-4f31-a9da-06de87ce7f07	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 07:15:38.961
6af17d26-ed76-497c-8048-9e10f2a1abfa	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 07:32:01.355
7d12350d-4b28-4518-aca6-30bbe3c57ff3	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 08:42:35.959
ab805a33-3efc-43e3-8424-ef45716aad13	65246d1c-3fed-498d-8db4-e8f90623eb27	USER_LOGIN	65246d1c-3fed-498d-8db4-e8f90623eb27	2025-08-02 08:43:01.354
8d9189b5-af49-46f2-887e-da4239e7f86d	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 08:44:09.556
0ca0d5f3-96da-4e39-94aa-5513cfd80fc1	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 09:18:16.155
6642207b-3f5a-4deb-bf43-ae0c81c45a50	da8d29f5-4280-46f0-b40b-f823a1696d02	USER_LOGIN	da8d29f5-4280-46f0-b40b-f823a1696d02	2025-08-02 09:18:43.866
8ae6a143-5140-4146-b8be-8b6c35f2d5c3	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	USER_LOGIN	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	2025-08-02 09:19:42.454
\.


--
-- Data for Name: assignment_questions; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.assignment_questions (id, question_text, points, minimum_words, maximum_words, assignment_id) FROM stdin;
question-1	Question is dummy text  Completed all questions.	30	200	500	assignment-1
question-2	Question is dummy text Skipped the last question.	30	200	500	assignment-1
question-3	Question is dummy text Included code samples.	30	200	500	assignment-2
\.


--
-- Data for Name: assignment_submission; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.assignment_submission (id, assignment_id, student_id, url, additional_notes, submitted_at, ontime, grading_status, score, feedback, last_accessed) FROM stdin;
submission-1	assignment-1	userId-1	khdsfkjf.com	Completed all questions.	2025-07-29 06:12:04.088	\N	PENDING	\N	\N	\N
submission-2	assignment-1	userId-2	kjdkjshd.com	Skipped the last question.	2025-07-29 06:12:04.088	\N	PENDING	\N	\N	\N
submission-3	assignment-2	userId-3	akdjhk.com	Included code samples.	2025-07-29 06:12:04.088	\N	PENDING	\N	\N	\N
\.


--
-- Data for Name: assignments; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.assignments (id, title, description, max_score, time_limit, difficulty, instructions, created_by, updated_by, created_at, updated_at, end_date, module_id) FROM stdin;
assignment-1	JavaScript Basics Quiz	Complete this quiz to test your knowledge of variables and data types.	100	30	EASY	{"instruction 1": ["kdshk", "kjdhks"], "instruction 2": ["kdshk", "kjdhks"]}	userId-1	userId-1	2025-07-29 06:12:01.769+00	2025-07-29 06:12:01.769+00	\N	module-1
assignment-2	Functions in JavaScript	Answer the following questions based on JavaScript functions.	100	45	MEDIUM	{"instruction 1": ["kdshk", "kjdhks"], "instruction 2": ["kdshk", "kjdhks"]}	userId-1	userId-1	2025-07-29 06:12:01.769+00	2025-07-29 06:12:01.769+00	\N	module-2
\.


--
-- Data for Name: badges; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.badges (id, title, criteria, icon, "createdBy", "updatedBy", category) FROM stdin;
badge-1	Course Completion - JS	Completed JavaScript for Beginners	completion-js.png	userId-1	\N	COMPLETION
badge-2	PostgreSQL Pro	Completed Advanced PostgreSQL	postgres-badge.png	userId-1	\N	COMPLETION
badge-3	Hackathon Participant	Participated in Hackathon 2025	hackathon.png	userId-1	\N	COMPLETION
badge-4	Custom Award: Design Hero	Exceptional UI contribution	design-hero.png	userId-1	\N	COMPLETION
badge-5	Quiz Master	Top 1% in final quizzes	quiz-master.png	userId-1	\N	COMPLETION
\.


--
-- Data for Name: block_types; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.block_types (id, name, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: catalog_courses; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.catalog_courses (catalog_id, course_id, created_at) FROM stdin;
catalog-1	febb06cd-9b18-45cc-a746-66968d889afd	2025-07-29 09:29:14.405+00
catalog-1	course-1	2025-07-29 09:29:15.17+00
1620c4da-8bae-4b25-bed0-3a5709d32a38	course-2	2025-07-29 10:45:30.289+00
469f8ff3-bcfb-4451-9223-f36262ce44d2	course-1	2025-07-30 04:45:36.372+00
1620c4da-8bae-4b25-bed0-3a5709d32a38	febb06cd-9b18-45cc-a746-66968d889afd	2025-07-30 05:10:48.852+00
1620c4da-8bae-4b25-bed0-3a5709d32a38	course-1	2025-07-30 05:10:49.308+00
c7a53ac8-69de-42bd-98d1-ab3ca0647276	course-1	2025-07-30 07:17:22.756+00
c7a53ac8-69de-42bd-98d1-ab3ca0647276	course-2	2025-07-31 04:41:15.111+00
469f8ff3-bcfb-4451-9223-f36262ce44d2	febb06cd-9b18-45cc-a746-66968d889afd	2025-07-31 04:48:15.661+00
1620c4da-8bae-4b25-bed0-3a5709d32a38	e289ffee-ef1e-46e3-acca-1edcdd5436ae	2025-08-01 06:08:07.002+00
e82f5f47-41fd-4af3-a381-855cc8ab4ee2	course-1	2025-08-02 05:46:36.029+00
\.


--
-- Data for Name: catalogs; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.catalogs (id, name, description, thumbnail, created_at, updated_at, "createdBy", "updatedBy") FROM stdin;
catalog-1	Senior Business credit	Learn Business Credit building, the “I Want Remedy Now” system, and Private Merchant Processing. Access tools to assess readiness, book a counselling session, and explore the course catalogue with the "Ready-O-Meter"	https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQo607q4L5CfPfQMgZYI2KaW6oIX-Q-KY2qFezR4IbclihcRtBQ	2025-07-29 06:11:34.976+00	2025-08-01 09:29:47.851+00	\N	\N
e82f5f47-41fd-4af3-a381-855cc8ab4ee2	vansh catalog	It's the description of the vansh catalog	https://images.pexels.com/photos/1266810/pexels-photo-1266810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1	2025-08-02 05:46:35.677+00	2025-08-02 06:14:57.538+00	\N	\N
c7a53ac8-69de-42bd-98d1-ab3ca0647276	Operate Private	Discover the core principles of the Operate Private course and what it empowers you to do. Use the official checklist and scorecard with a counsellor’s help. Explore all lessons and learn how this course helps you operate privately and safeguard your estate.	https://images.stockcake.com/public/9/5/2/95295c7c-79f0-4d2b-8dfe-068248f9da72_large/patriotic-businessman-standing-stockcake.jpg	2025-07-30 07:13:28.994+00	2025-07-31 04:41:11.964+00	\N	\N
469f8ff3-bcfb-4451-9223-f36262ce44d2	Become Private + New SOV 101	Get introduced to SOV 101 and Become Private courses. Use the readiness checklist and scorecard with a counsellor to assess eligibility. Explore the course catalogue and learn how this course begins your private sovereignty journey.	https://img.freepik.com/premium-photo/luxury-lifestyle-couple-hugging-front-their-elegant-home-expensive-vehicle_1274913-13280.jpg?w=360	2025-07-29 09:25:28.935+00	2025-07-31 04:48:12.645+00	\N	\N
1620c4da-8bae-4b25-bed0-3a5709d32a38	Orientation to the Private Path – Roadmap Series	Meet Coach Paulmicheal and discover what Creditor Academy stands for.\nUnderstand your journey through the Roadmap Series to private living.\nExplore the Sovereignty Master Class and what each level unlocks.\nLearn how to access premium courses, tools, and mentorship.	https://www.creditoracademy.com/files/8178604/card2(2).jpg?lmsauth=fa64a212d6ada6c11807ecf250c64deb019a2abe	2025-07-29 10:36:50.197+00	2025-08-01 06:08:03.707+00	\N	\N
\.


--
-- Data for Name: certificates; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.certificates (id, user_id, course_id, issued_at, "certificateUrl", "uniqueCode", "isActive", "createdBy", "updatedBy") FROM stdin;
certificate-1	userId-1	course-1	2025-07-29 06:12:38.022	https://example.com/certificates/certificate-1.pdf	CERT-001	t	admin-1	admin-1
certificate-2	userId-2	course-2	2025-07-29 06:12:38.022	https://example.com/certificates/certificate-2.pdf	CERT-002	t	admin-2	admin-2
certificate-5	userId-2	course-1	2025-07-29 06:12:38.022	https://example.com/certificates/certificate-5.pdf	CERT-005	t	admin-3	admin-3
\.


--
-- Data for Name: chat_message; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.chat_message (id, sender_id, receiver_id, content, "timeStamp", conversation_id) FROM stdin;
msg-1	userId-1	userId-3	Hey, did you complete the quiz?	2025-07-29 06:12:27.003+00	conv-1
msg-2	userId-3	userId-2	Yes, I did! It was tricky.	2025-07-29 06:12:27.003+00	conv-1
\.


--
-- Data for Name: chatbot_questions; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.chatbot_questions (id, section_id, question, response, created_at, course_id, lesson_id) FROM stdin;
q-1	section-1	How can I reset my password?	Go to settings and click on "Reset Password".	2025-07-29 06:12:35.914+00	course-1	\N
q-2	section-2	What is the duration of this course?	It takes approximately 6 weeks.	2025-07-29 06:12:35.914+00	course-1	\N
q-3	section-2	Do I need to complete this lesson to proceed?	Yes, lessons must be completed in order.	2025-07-29 06:12:35.914+00	course-2	\N
\.


--
-- Data for Name: chatbot_sections; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.chatbot_sections (id, name, created_at) FROM stdin;
section-1	General Info	2025-07-29 06:12:33.071+00
section-2	Course Queries	2025-07-29 06:12:33.071+00
\.


--
-- Data for Name: comment; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.comment (id, post_id, user_id, content, "createdAt") FROM stdin;
comment-1	post-1	userId-2	Yes! The new JSX transform is awesome.	2025-07-29 06:12:56.448
comment-2	post-2	userId-1	We’ve just started experimenting with it!	2025-07-29 06:12:56.448
\.


--
-- Data for Name: contactus; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.contactus (id, first_name, last_name, email, message, created_at) FROM stdin;
contact-1	Zara	Khan	zara@example.com	I have a question regarding course enrollment.	2025-07-29 06:26:58.812+00
contact-2	Rahul	Sharma	rahul@example.com	When does the next batch start?	2025-07-29 06:26:58.812+00
\.


--
-- Data for Name: conversations; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.conversations (conv_id, subject, user1_id, user2_id) FROM stdin;
conv-1	Assignment Discussion	userId-1	userId-2
conv-2	Course Feedback	userId-3	userId-1
\.


--
-- Data for Name: course_admins; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.course_admins (course_id, user_id) FROM stdin;
course-1	userId-1
course-2	userId-2
course-1	userId-2
febb06cd-9b18-45cc-a746-66968d889afd	userId-1
febb06cd-9b18-45cc-a746-66968d889afd	6fa56a47-5473-4fb4-9acc-46605ea9c6ae
course-2	65246d1c-3fed-498d-8db4-e8f90623eb27
course-2	6fa56a47-5473-4fb4-9acc-46605ea9c6ae
\.


--
-- Data for Name: course_instructors; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.course_instructors (course_id, user_id, "isPrimary") FROM stdin;
course-2	da8d29f5-4280-46f0-b40b-f823a1696d02	f
f1a98b3c-43ed-4701-8bf8-a997bf78fbfa	65246d1c-3fed-498d-8db4-e8f90623eb27	t
e289ffee-ef1e-46e3-acca-1edcdd5436ae	c95ecf19-a941-46d2-a97d-937fcb6dcacb	t
8db10728-1758-4984-a4e7-0587a2e57161	b1936e0d-9d9c-44da-92c6-ae54bf308630	t
08819eae-f9fb-4d2d-bcf7-48bdc443c820	65246d1c-3fed-498d-8db4-e8f90623eb27	t
course-2	userId-2	f
febb06cd-9b18-45cc-a746-66968d889afd	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	f
course-1	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	f
febb06cd-9b18-45cc-a746-66968d889afd	userId-2	f
course-1	da8d29f5-4280-46f0-b40b-f823a1696d02	f
course-1	cae3dc9b-7d0d-42c2-a792-03571a3efe0a	f
febb06cd-9b18-45cc-a746-66968d889afd	8da2cf83-c9fd-4a16-b3e6-5d9342411941	f
course-2	userId-3	f
course-2	cae3dc9b-7d0d-42c2-a792-03571a3efe0a	f
course-1	userId-3	f
febb06cd-9b18-45cc-a746-66968d889afd	userId-3	f
febb06cd-9b18-45cc-a746-66968d889afd	da8d29f5-4280-46f0-b40b-f823a1696d02	f
course-2	8da2cf83-c9fd-4a16-b3e6-5d9342411941	f
course-2	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	f
\.


--
-- Data for Name: course_reviews; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.course_reviews (id, user_id, course_id, rating, comment, created_at) FROM stdin;
review-1	userId-2	course-1	5	Excellent course! Learned a lot.	2025-07-29 06:11:45.778+00
review-2	userId-3	course-2	4	Good content but could use more examples.	2025-07-29 06:11:45.778+00
\.


--
-- Data for Name: courses; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.courses (id, title, description, learning_objectives, "isHidden", course_status, estimated_duration, max_students, course_level, instructor_id, "courseType", deleted_at, "lockModules", price, "requireFinalQuiz", thumbnail, created_at, updated_at, "createdBy", "updatedBy") FROM stdin;
course-2	Advanced PostgreSQL	Deep dive into PostgreSQL indexing, performance tuning, and advanced SQL techniques and methods.	{}	f	PUBLISHED	180	\N	BEGINNER	userId-2	SEQUENTIAL	\N	LOCKED	199.99	t	https://images.unsplash.com/photo-1753550639305-92c17f3532db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8	2025-07-29 06:11:37.33+00	2025-08-01 04:50:24.213+00	\N	6fa56a47-5473-4fb4-9acc-46605ea9c6ae
course-1	JavaScript for Beginnerss	Learn the basics of JavaScript, the most popular programming language for the web and app.	{}	f	PUBLISHED	120	\N	BEGINNER	userId-1	SEQUENTIAL	\N	LOCKED	100.00	t	https://images.unsplash.com/photo-1753550639305-92c17f3532db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8	2025-07-29 06:11:37.33+00	2025-08-01 05:24:08.289+00	\N	65246d1c-3fed-498d-8db4-e8f90623eb27
febb06cd-9b18-45cc-a746-66968d889afd	Deep Learing n Fundamsd.,sadentalsss	Deep learning is a subset of machine learning that uses neural networks with many layers to model complex patterns in data.\nIt powers advanced applications like image recognition, natural language processing, and autonomous systems.	{"Master neral network basics","Implement deep learning models"}	f	PUBLISHED	30 mins	80	ADVANCE	\N	OPEN	\N	UNLOCKED	79.99	t	https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2024/11/Hill-Stations-Near-Roorkee-cp-840x425.jpg	2025-07-29 09:27:26.703+00	2025-08-01 10:53:13.618+00	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	65246d1c-3fed-498d-8db4-e8f90623eb27
08819eae-f9fb-4d2d-bcf7-48bdc443c820	dd	ggggg	{hjkjjkjgkjgk}	f	DRAFT	33	22	BEGINNER	\N	OPEN	\N	UNLOCKED	111.00	t	https://d3sftlgbtusmnv.cloudfront.net/blog/wp-content/uploads/2024/11/Hill-Stations-Near-Roorkee-cp-840x425.jpg	2025-08-01 05:02:08.168+00	2025-08-01 11:21:38.822+00	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
8db10728-1758-4984-a4e7-0587a2e57161	web d	 welcomewelcomewelcomewelcomewelcomewelcomewelcomewelco\nmewelcomewelcomewelcomewelcomewelcomewelcomewelcomewelcome\n	{okkkkkkk}	t	PUBLISHED	35	4	BEGINNER	\N	OPEN	\N	UNLOCKED	110.98	f	https://images.unsplash.com/photo-1753550639305-92c17f3532db?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8	2025-08-01 04:45:35.25+00	2025-08-01 11:21:49.48+00	b1936e0d-9d9c-44da-92c6-ae54bf308630	65246d1c-3fed-498d-8db4-e8f90623eb27
f1a98b3c-43ed-4701-8bf8-a997bf78fbfa	draft	dd	{dd}	f	DRAFT	2	0	BEGINNER	\N	OPEN	\N	UNLOCKED	22.98	t	https://wallpapers.com/images/featured/technology-w65hwkhmusntb0j9.jpg	2025-08-01 04:38:43.892+00	2025-08-01 11:23:50.784+00	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
e289ffee-ef1e-46e3-acca-1edcdd5436ae	machine learning	hello everyone	{}	f	PUBLISHED	30	30	BEGINNER	\N	OPEN	\N	UNLOCKED	3000.00	t	https://shiftasia.com/community/content/images/size/w2000/2025/06/ml.png	2025-08-01 04:39:49.378+00	2025-08-02 07:22:02.075+00	c95ecf19-a941-46d2-a97d-937fcb6dcacb	65246d1c-3fed-498d-8db4-e8f90623eb27
\.


--
-- Data for Name: debate_participants; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.debate_participants (id, debate_id, user_id, "group", joined_at, submitted_at, last_accessed) FROM stdin;
\.


--
-- Data for Name: debate_response; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.debate_response (id, debate_id, text, user_id, marks, feedback, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: debates; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.debates (id, module_id, title, statement, instruction, status, created_at, updated_at, "createdBy", "updatedBy", deleted_at, start_date, end_date, total_marks) FROM stdin;
\.


--
-- Data for Name: engagement; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.engagement (id, res_id, user_id, type, created_at) FROM stdin;
\.


--
-- Data for Name: essay_submissions; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.essay_submissions (id, text, essay_id, student_id, submitted_at, ontime, time_spent, word_count, grading_status, score, feedback, last_accessed) FROM stdin;
\.


--
-- Data for Name: essays; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.essays (id, title, description, max_points, time_limit, word_limit, difficulty, essay_topic, passing_score, instructions, created_at, updated_at, end_date, created_by, updated_by, module_id) FROM stdin;
\.


--
-- Data for Name: event; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.event (id, title, description, "startTime", "endTime", location, "isRecurring", "calendarType", visibility, "creatorId", "updatedBy", "groupId", course_id) FROM stdin;
cmdpuj6l50010ex3wi5ohdkxt	okok	https://meet.google.com/xff-btah-psp	2025-07-30 16:30:00	2025-07-30 17:30:00	\N	f	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdputafe001gex3w7xfvxt0e	okok	https://meet.google.com/xff-btah-psp	2025-07-30 16:54:00	2025-07-30 17:33:00	\N	f	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdpv9l1z001mex3w14n44kak	Event Become Private 	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-30 12:30:00	2025-07-30 13:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdpxlr1c000daz3x9w7x0xr1	system	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-30 13:33:00	2025-07-30 14:33:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdu0so8l0001hcncyla1s3gt	tanu now happy with the right spelling -updated-	i am trying this event dont delete it	2025-08-02 10:05:00	2025-08-02 10:20:00	meet	t	\N	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	course-2
cmdsfodkj0001ee2v7vzxmgcs	test	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-08-01 08:30:00	2025-08-01 09:30:00	europe	t	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdsg0peh0006ee2vs49x2hlg	testing 	https://meet.google.com/xtg-hxqq-kbu?hs=146	2025-08-01 08:30:00	2025-08-01 09:30:00	\N	f	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdpujol00014ex3w4r1kcn9h	okok	https://meet.google.com/xff-btah-psp	2025-07-30 16:30:00	2025-07-30 17:30:00	\N	f	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdpukjpg0016ex3wtjc33exb	Event Private	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-30 13:30:00	2025-07-30 14:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdpvgezc001oex3we1j1wala	okok	https://meet.google.com/xff-btah-psp	2025-07-30 04:30:00	2025-07-30 13:30:00	\N	f	GROUP	PRIVATE	65246d1c-3fed-498d-8db4-e8f90623eb27	\N	\N	\N
cmdpuhuqb000wex3w9zhdpg9c	Event Become Private 	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-30 11:30:00	2025-07-30 12:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdpwa8mu0003az3x5kgfta57	evennt added	https://meet.google.com/xtg-hxqq-kbu?hs=146	2025-07-30 13:30:00	2025-07-30 14:30:00	\N	f	GROUP	PRIVATE	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	\N	\N	\N
cmdpv6ozw001kex3wcglqa5bj	Couse time	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-30 12:30:00	2025-07-30 13:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdu0r1ql003ud52cqa1ex5ps	iglkygj	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-08-02 03:32:00	2025-08-02 04:30:00	\N	f	GROUP	PRIVATE	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	\N	\N	e289ffee-ef1e-46e3-acca-1edcdd5436ae
cmdr4kbfl0001ae3fkzg9ngpk	Become private 	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-31 08:30:00	2025-07-31 09:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdr7h86g00098m3x3wqoi9i5	Event Become Private	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-07-31 12:30:00	2025-07-31 13:30:00	\N	f	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	\N
cmdu0nwlr003jd52cqlz3xhgs	iglkygj	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-08-02 03:32:00	2025-08-02 04:30:00		t	GROUP	PRIVATE	0a51ade6-65f9-465d-9c1e-ddd046f62a0f	\N	\N	e289ffee-ef1e-46e3-acca-1edcdd5436ae
cmdu11hv4003yd52chfjti4wd	jsndfln	https://meet.google.com/goe-pjnv-aeq?hs=146	2025-08-03 03:30:00	2025-08-03 04:30:00		t	GROUP	PRIVATE	6fa56a47-5473-4fb4-9acc-46605ea9c6ae	\N	\N	f1a98b3c-43ed-4701-8bf8-a997bf78fbfa
\.


--
-- Data for Name: event_participant; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.event_participant (id, "eventId", "userId", role) FROM stdin;
\.


--
-- Data for Name: group_member; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.group_member (id, user_id, group_id, role, joined_at) FROM stdin;
cmdo54d1b0000t7kkoph07cyt	userId-1	group-1	LEARNER	2025-07-29 06:12:50.303
cmdo54d1b0001t7kkhlsr57d3	userId-2	group-1	LEARNER	2025-07-29 06:12:50.303
cmdo54d1b0002t7kk9lglm79h	userId-2	group-2	LEARNER	2025-07-29 06:12:50.303
\.


--
-- Data for Name: group_message; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.group_message (id, group_id, sender_id, content, type, mime_type, is_pinned, "timeStamp") FROM stdin;
msg-1	group-1	userId-1	Welcome to the group!	TEXT	\N	f	2025-07-29 06:13:00.723
msg-2	group-2	userId-2	Happy to be here!	TEXT	\N	f	2025-07-29 06:13:00.723
\.


--
-- Data for Name: group_post; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.group_post (id, group_id, user_id, type, title, content, media_url, is_pinned, "createdAt") FROM stdin;
post-1	group-1	userId-1	POST	\N	Hey everyone! Let’s discuss the new React updates.	\N	f	2025-07-29 06:12:52.867
post-2	group-2	userId-2	POST	\N	Anyone tried the latest GPT model in production?	\N	f	2025-07-29 06:12:52.867
\.


--
-- Data for Name: groups; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.groups (id, name, description, created_by, "createdAt", "createdBy", "updatedBy") FROM stdin;
group-1	Frontend Developers	A group for discussing HTML, CSS, and JavaScript	userId-1	2025-07-29 06:12:46.908	\N	\N
group-2	Backend Engineers	All things related to Node.js, databases, and APIs	userId-2	2025-07-29 06:12:46.908	\N	\N
group-3	DevOps Gurus	CI/CD, cloud infrastructure, and more	userId-3	2025-07-29 06:12:46.908	\N	\N
group-4	AI Enthusiasts	Deep learning, ML models, and data science topics	userId-4	2025-07-29 06:12:46.908	\N	\N
group-5	UI/UX Designers	Design principles, prototyping tools, and feedback	userId-5	2025-07-29 06:12:46.908	\N	\N
\.


--
-- Data for Name: lesson_blocks; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.lesson_blocks (id, lesson_id, block_type_id, template_id, "order", custom_data, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: lessons; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.lessons (id, title, description, "order", created_at, updated_at, lesson_status, "createdBy", "updatedBy", estimated_duration, module_id) FROM stdin;
lesson-1	Declaring Variables	How to declare variables using let, const, and var.	1	2025-07-29 06:11:56.567+00	2025-07-29 06:11:56.567+00	PUBLISHED	\N	\N	\N	module-1
lesson-2	Primitive Data Types	Overview of strings, numbers, booleans, null, and undefined.	2	2025-07-29 06:11:56.567+00	2025-07-29 06:11:56.567+00	PUBLISHED	\N	\N	\N	module-1
lesson-3	Defining Functions	Syntax and examples of function declarations.	1	2025-07-29 06:11:56.567+00	2025-07-29 06:11:56.567+00	PUBLISHED	\N	\N	\N	module-1
\.


--
-- Data for Name: like; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public."like" (id, post_id, user_id, "createdAt") FROM stdin;
likeId-1	post-1	userId-2	2025-07-29 06:12:58.289
likeId-2	post-2	userId-1	2025-07-29 06:12:58.289
\.


--
-- Data for Name: logs; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.logs (id, user_id, action, entity, entity_id, details, ip_address, device_info, "timestamp") FROM stdin;
log-1	userId-1	LOGIN	user	userId-1	\N	192.168.1.101	Chrome on Windows	2025-07-29 06:12:28.666+00
log-2	userId-2	COURSE_ENROLL	course	course-1	\N	192.168.1.102	Safari on macOS	2025-07-29 06:12:28.666+00
\.


--
-- Data for Name: modules; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.modules (id, course_id, title, description, "order", created_at, updated_at, estimated_duration, module_status, thumbnail, "createdBy", "updatedBy") FROM stdin;
module-2	course-1	JavaScript Functions & Scope	Understand how functions and scope work.	2	2025-07-29 06:11:54.826+00	2025-07-29 06:11:54.826+00	90	PUBLISHED	\N	\N	\N
module-3	course-2	PostgreSQL Indexing	Learn about indexing for query optimization.	1	2025-07-29 06:11:54.826+00	2025-07-29 06:11:54.826+00	60	PUBLISHED	\N	\N	\N
40acadfc-88f7-4c2e-8317-e056deca5fc1	course-2	mnbv	mc.mz	2	2025-07-30 04:26:45.146+00	2025-07-30 04:26:45.146+00	60	PUBLISHED	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
2171b713-d340-4833-9066-02796ca91c60	febb06cd-9b18-45cc-a746-66968d889afd	check scorm	huhuhuhuhu	1	2025-07-29 10:10:39.073+00	2025-07-29 10:10:39.073+00	60	DRAFT	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	0a51ade6-65f9-465d-9c1e-ddd046f62a0f
module-1	course-1	(Updated) module	 (Updated) test description	3	2025-07-29 06:11:54.826+00	2025-07-29 06:11:54.826+00	60	PUBLISHED	test thumbnail	\N	65246d1c-3fed-498d-8db4-e8f90623eb27
c02e6f08-baaf-4421-a1c3-3e582c2e1f37	course-1	ssss	test description	3	2025-07-30 06:08:20.14+00	2025-07-30 06:08:20.14+00	60	PUBLISHED	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	0a51ade6-65f9-465d-9c1e-ddd046f62a0f
2920bd31-c78a-47e9-b446-7691f4994266	course-2	test 10 module	test description	3	2025-07-30 05:45:44.302+00	2025-07-30 05:45:44.302+00	60	DRAFT	test thumbnail	43c29d45-bea7-4159-a9a6-90ae56918fb7	0a51ade6-65f9-465d-9c1e-ddd046f62a0f
b4413505-306f-4883-b77a-f02d30f77542	course-1	deaft	dd	4	2025-08-01 04:37:17.472+00	2025-08-01 04:37:17.472+00	60	DRAFT	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
06af4835-ac3c-46cc-9140-66d03a91bc79	f1a98b3c-43ed-4701-8bf8-a997bf78fbfa	dd	dd	1	2025-08-01 04:40:00.443+00	2025-08-01 04:40:00.443+00	60	DRAFT	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
c003e6c0-4a20-422c-959d-cc2540fbf7e7	8db10728-1758-4984-a4e7-0587a2e57161	fffff	khjhffd	1	2025-08-01 04:46:20.893+00	2025-08-01 04:46:20.893+00	60	PUBLISHED	test thumbnail	b1936e0d-9d9c-44da-92c6-ae54bf308630	b1936e0d-9d9c-44da-92c6-ae54bf308630
519db935-d1b7-4336-82c5-1d3ca9c0c34b	e289ffee-ef1e-46e3-acca-1edcdd5436ae	Introduction machine learning	hello	1	2025-08-01 05:17:46.871+00	2025-08-01 05:17:46.871+00	60	PUBLISHED	https://shiftasia.com/community/content/images/size/w2000/2025/06/ml.png	c95ecf19-a941-46d2-a97d-937fcb6dcacb	c95ecf19-a941-46d2-a97d-937fcb6dcacb
e7170da4-08ba-48e3-841a-c9c73dcddb75	course-2	(update) test 10 module	test description	3	2025-08-02 06:04:23.412+00	2025-08-02 06:04:23.412+00	50	DRAFT	test thumbnail	65246d1c-3fed-498d-8db4-e8f90623eb27	65246d1c-3fed-498d-8db4-e8f90623eb27
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.notifications (id, user_id, type, title, message, read, created_at, updated_at, related_id, related_type, email_sent, deleted_at) FROM stdin;
notif-1	userId-1	chat notification	New Assignment Uploaded	You have a new assignment in Course 1.	f	2025-07-29 06:12:30.583+00	2025-07-29 06:12:30.583+00	\N	\N	f	\N
notif-2	userId-2	chat notification	Course Completed	Congratulations! You’ve completed the course.	f	2025-07-29 06:12:30.583+00	2025-07-29 06:12:30.583+00	\N	\N	f	\N
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.order_items (id, order_id, price, "catalogId", "courseId", "createdBy", "updatedBy") FROM stdin;
item-1	order-1	299.99	\N	course-1	\N	\N
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.orders (id, user_id, total_amount, order_date, updated_at, order_status, payment_id, payment_method, deleted_at) FROM stdin;
order-1	userId-1	299.99	2025-07-29 06:12:21.137+00	2025-07-29 06:12:21.137+00	COMPLETED	PAY123	Credit Card	\N
order-2	userId-2	149.49	2025-07-29 06:12:21.137+00	2025-07-29 06:12:21.137+00	PENDING	PAY456	UPI	\N
\.


--
-- Data for Name: payments; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.payments (id, order_id, amount, status, transaction_id, payment_method, payment_url, gateway_response, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: question_options; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.question_options (id, "questionId", text, "matchWith", "isCorrect", created_at) FROM stdin;
opt-1	question-1	int x = 10;	\N	f	2025-07-29 06:12:12.429+00
opt-2	question-1	let x = 10;	\N	t	2025-07-29 06:12:12.429+00
opt-3	question-1	var x := 10;	\N	f	2025-07-29 06:12:12.429+00
opt-4	question-2	"null"	\N	f	2025-07-29 06:12:12.429+00
opt-5	question-2	"object"	\N	t	2025-07-29 06:12:12.429+00
opt-6	question-3	func	\N	f	2025-07-29 06:12:12.429+00
opt-7	question-3	function	\N	t	2025-07-29 06:12:12.429+00
opt-8	question-3	method	\N	f	2025-07-29 06:12:12.429+00
\.


--
-- Data for Name: quiz_question_responses; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.quiz_question_responses (id, "attemptId", "questionId", selected, "isCorrect", created_at) FROM stdin;
response-1	attempt-1	question-1	"[\\"let x = 10;\\"]"	t	2025-07-29 06:12:17.275+00
response-2	attempt-1	question-2	"[\\"\\\\\\"null\\\\\\"\\"]"	f	2025-07-29 06:12:17.275+00
response-3	attempt-2	question-3	"[\\"function\\"]"	t	2025-07-29 06:12:17.275+00
\.


--
-- Data for Name: quiz_questions; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.quiz_questions (id, quiz_id, question, options, correct_answer, created_at, question_type, "createdBy", "updatedBy", question_score) FROM stdin;
question-1	quiz-1	Which of the following is a valid variable declaration in JavaScript?	\N	let x = 10;	2025-07-29 06:12:10.069+00	MCQ	\N	\N	3
question-2	quiz-1	What type is returned by `typeof null` in JavaScript?	\N	"object"	2025-07-29 06:12:10.069+00	MCQ	\N	\N	3
question-3	quiz-2	Which keyword is used to define a function in JavaScript?	\N	function	2025-07-29 06:12:10.069+00	MCQ	\N	\N	3
\.


--
-- Data for Name: quizzes; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.quizzes (id, module_id, title, type, "maxAttempts", created_at, updated_at, actions, max_score, min_score, time_estimate, "createdBy", "updatedBy") FROM stdin;
quiz-1	module-1	Variables and Data Types Quiz	GENERAL	3	2025-07-29 06:12:07.322+00	2025-07-29 06:12:07.322+00	\N	100	30	20	\N	\N
quiz-2	module-2	Functions Quiz	GENERAL	2	2025-07-29 06:12:07.322+00	2025-07-29 06:12:07.322+00	\N	100	40	25	\N	\N
\.


--
-- Data for Name: recurrence_exception; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.recurrence_exception (id, "eventId", occurrence_date, "createdAt", "UpdatedBy") FROM stdin;
cmdu1j20q0043d52clyo9luc8	cmdu0so8l0001hcncyla1s3gt	2026-06-02 10:05:00	2025-08-02 09:18:54.458	65246d1c-3fed-498d-8db4-e8f90623eb27
cmdu1lf0a0045d52c1qp30eyw	cmdu0so8l0001hcncyla1s3gt	2025-08-02 10:05:00	2025-08-02 09:20:44.602	6fa56a47-5473-4fb4-9acc-46605ea9c6ae
\.


--
-- Data for Name: recurrence_rule; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.recurrence_rule (id, "eventId", frequency, "interval", "byDay", "endDate", count) FROM stdin;
cmdsfodkj0002ee2v8lmny8kd	cmdsfodkj0001ee2v7vzxmgcs	WEEKLY	1	\N	2026-07-31 09:00:00	\N
cmdu0nwlr003kd52cw4w9wt6r	cmdu0nwlr003jd52cqlz3xhgs	DAILY	1	\N	2026-08-02 03:30:00	\N
cmdu11hv4003zd52c4qulpdb9	cmdu11hv4003yd52chfjti4wd	DAILY	1	\N	2026-08-03 03:30:00	\N
cmdu0so8l0002hcncehzqqx6j	cmdu0so8l0001hcncyla1s3gt	MONTHLY	1	\N	2026-07-31 09:00:00	\N
\.


--
-- Data for Name: reminder; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.reminder (id, "eventId", "userId", "triggerTime", method) FROM stdin;
\.


--
-- Data for Name: resource; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.resource (id, group_id, module_id, uploaded_by, resource_type, url, description, is_preview, duration, file_size, created_at, updated_at) FROM stdin;
155aecf9-bb8c-4fd6-8cb8-485cf10654e6	\N	40acadfc-88f7-4c2e-8317-e056deca5fc1	instructor	SCORM	/uploads/scorm/155aecf9-bb8c-4fd6-8cb8-485cf10654e6/index.html	Dummy SCORM test file	f	\N	1646	2025-07-31 06:57:37.399+00	2025-07-31 06:57:37.88+00
e1ee54e5-86fe-406e-8549-c9f50b9d0283	\N	2920bd31-c78a-47e9-b446-7691f4994266	instructor	SCORM	/uploads/scorm/e1ee54e5-86fe-406e-8549-c9f50b9d0283/index.html	Dummy SCORM test file	f	\N	1646	2025-07-31 07:00:52.779+00	2025-07-31 07:00:53.089+00
6ee30bb0-8a09-4e24-82e4-6ae605b89560	\N	module-2	instructor	SCORM	/uploads/scorm/6ee30bb0-8a09-4e24-82e4-6ae605b89560/index.html	Dummy SCORM test file	f	\N	11688	2025-08-01 05:41:10.706+00	2025-08-01 05:41:11.136+00
0c4998e4-de2a-4615-b13d-d6ab498441f4	\N	module-1	instructor	SCORM	/uploads/scorm/0c4998e4-de2a-4615-b13d-d6ab498441f4/index.html	Dummy SCORM test file	f	\N	11688	2025-08-01 06:07:24.365+00	2025-08-01 06:07:24.716+00
\.


--
-- Data for Name: support_ticket; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.support_ticket (id, student_id, category, priority, subject, description, attachments, status, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: templates; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.templates (id, block_type_id, name, content, fields, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: ticket_reply; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.ticket_reply (id, ticket_id, sender_id, message, created_at) FROM stdin;
\.


--
-- Data for Name: user_badges; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_badges (id, badge_id, user_id, issue_date, "createdBy", "updatedBy") FROM stdin;
userBadge-1	badge-1	userId-1	2025-07-29 06:12:43.557	userId-1	\N
userBadge-2	badge-2	userId-2	2025-07-29 06:12:43.557	userId-2	\N
userBadge-3	badge-3	userId-3	2025-07-29 06:12:43.557	userId-2	\N
userBadge-4	badge-4	userId-2	2025-07-29 06:12:43.557	userId-2	\N
userBadge-5	badge-5	userId-1	2025-07-29 06:12:43.557	userId-2	\N
\.


--
-- Data for Name: user_catalog_access; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_catalog_access (id, user_id, catalog_id, granted_by, subscription_start, subscription_end, status, granted_on) FROM stdin;
access-1	userId-1	catalog-1	MANUAL	2025-07-29 06:11:50.422+00	\N	ACTIVE	2025-07-29 06:11:50.422+00
\.


--
-- Data for Name: user_course_access; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_course_access (user_id, course_id, granted_by, subscription_start, subscription_end, status, granted_on) FROM stdin;
4cad7df7-af75-491b-925d-3361386e58b0	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 11:48:23.947+00	\N	ACTIVE	2025-07-31 11:48:23.948+00
userId-2	course-1	MANUAL	2025-07-29 06:11:52.837+00	\N	ACTIVE	2025-07-29 06:11:52.837+00
5d9c8081-5c53-474a-ac0c-73e94047da8a	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 11:48:23.947+00	\N	ACTIVE	2025-07-31 11:48:23.948+00
4cad7df7-af75-491b-925d-3361386e58b0	course-2	MANUAL	2025-07-31 11:48:56.761+00	\N	ACTIVE	2025-07-31 11:48:56.762+00
5d9c8081-5c53-474a-ac0c-73e94047da8a	course-2	MANUAL	2025-07-31 11:48:56.761+00	\N	ACTIVE	2025-07-31 11:48:56.762+00
cae3dc9b-7d0d-42c2-a792-03571a3efe0a	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 12:20:56.682+00	\N	ACTIVE	2025-07-31 12:20:56.683+00
65246d1c-3fed-498d-8db4-e8f90623eb27	course-1	MANUAL	2025-07-29 07:06:17.016+00	\N	ACTIVE	2025-07-29 07:06:17.016+00
65246d1c-3fed-498d-8db4-e8f90623eb27	course-2	MANUAL	2025-07-29 07:07:04.427+00	\N	ACTIVE	2025-07-29 07:07:04.427+00
b1936e0d-9d9c-44da-92c6-ae54bf308630	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 12:20:56.682+00	\N	ACTIVE	2025-07-31 12:20:56.683+00
c95ecf19-a941-46d2-a97d-937fcb6dcacb	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 12:20:56.682+00	\N	ACTIVE	2025-07-31 12:20:56.683+00
b1a8a301-2f87-4a55-8c60-62e0b39fa70c	course-2	MANUAL	2025-08-01 04:37:42.643+00	\N	ACTIVE	2025-08-01 04:37:42.644+00
b1a8a301-2f87-4a55-8c60-62e0b39fa70c	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-08-01 04:37:42.81+00	\N	ACTIVE	2025-08-01 04:37:42.81+00
9812918e-cf74-4192-a780-709c58713c5b	f1a98b3c-43ed-4701-8bf8-a997bf78fbfa	MANUAL	2025-08-01 04:39:41.147+00	\N	ACTIVE	2025-08-01 04:39:41.148+00
0a51ade6-65f9-465d-9c1e-ddd046f62a0f	course-2	MANUAL	2025-07-29 07:27:56.177+00	\N	ACTIVE	2025-07-29 07:27:56.178+00
3bc105a8-a80d-453e-9758-a15b7dccfaff	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:10:22.607+00	\N	ACTIVE	2025-08-01 05:10:22.608+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:18:36.341+00	\N	ACTIVE	2025-08-01 05:18:36.342+00
9812918e-cf74-4192-a780-709c58713c5b	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:18:36.341+00	\N	ACTIVE	2025-08-01 05:18:36.342+00
46626712-c9c2-41ff-ac4c-36f8ca86ab59	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:18:36.341+00	\N	ACTIVE	2025-08-01 05:18:36.342+00
cae3dc9b-7d0d-42c2-a792-03571a3efe0a	course-2	MANUAL	2025-07-29 07:43:43.605+00	\N	ACTIVE	2025-07-29 07:43:43.606+00
821782a3-a822-4297-aeab-66cf03550bec	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:18:36.341+00	\N	ACTIVE	2025-08-01 05:18:36.342+00
userId-3	course-1	MANUAL	2025-07-29 08:35:08.126+00	\N	ACTIVE	2025-07-29 08:35:08.127+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:18:43.696+00	\N	ACTIVE	2025-08-01 05:18:43.697+00
9812918e-cf74-4192-a780-709c58713c5b	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:18:43.696+00	\N	ACTIVE	2025-08-01 05:18:43.697+00
46626712-c9c2-41ff-ac4c-36f8ca86ab59	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:18:43.696+00	\N	ACTIVE	2025-08-01 05:18:43.697+00
821782a3-a822-4297-aeab-66cf03550bec	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:18:43.696+00	\N	ACTIVE	2025-08-01 05:18:43.697+00
userId-2	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:19:44.626+00	\N	ACTIVE	2025-08-01 05:19:44.627+00
userId-3	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:19:44.626+00	\N	ACTIVE	2025-08-01 05:19:44.627+00
65246d1c-3fed-498d-8db4-e8f90623eb27	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:22:01.302+00	\N	ACTIVE	2025-08-01 05:22:01.303+00
7c579f6a-9da1-4366-8e53-acea376a11da	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:25:47.638+00	\N	ACTIVE	2025-08-01 05:25:47.639+00
a626ac2c-8391-4c11-8143-40032cb949ed	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:29:10.341+00	\N	ACTIVE	2025-08-01 05:29:10.342+00
a626ac2c-8391-4c11-8143-40032cb949ed	e289ffee-ef1e-46e3-acca-1edcdd5436ae	MANUAL	2025-08-01 05:29:10.901+00	\N	ACTIVE	2025-08-01 05:29:10.901+00
userId-1	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:12:18.666+00	\N	ACTIVE	2025-07-31 08:12:18.667+00
821782a3-a822-4297-aeab-66cf03550bec	course-1	MANUAL	2025-07-31 08:48:13.155+00	\N	ACTIVE	2025-07-31 08:48:13.156+00
821782a3-a822-4297-aeab-66cf03550bec	course-2	MANUAL	2025-07-31 08:48:13.164+00	\N	ACTIVE	2025-07-31 08:48:13.164+00
821782a3-a822-4297-aeab-66cf03550bec	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:48:13.242+00	\N	ACTIVE	2025-07-31 08:48:13.242+00
7c579f6a-9da1-4366-8e53-acea376a11da	course-1	MANUAL	2025-07-31 08:52:58.403+00	\N	ACTIVE	2025-07-31 08:52:58.404+00
7c579f6a-9da1-4366-8e53-acea376a11da	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:52:58.443+00	\N	ACTIVE	2025-07-31 08:52:58.443+00
7c579f6a-9da1-4366-8e53-acea376a11da	course-2	MANUAL	2025-07-31 08:52:58.442+00	\N	ACTIVE	2025-07-31 08:52:58.442+00
6fa56a47-5473-4fb4-9acc-46605ea9c6ae	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:54:38.42+00	\N	ACTIVE	2025-07-31 08:54:38.421+00
65246d1c-3fed-498d-8db4-e8f90623eb27	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:54:38.42+00	\N	ACTIVE	2025-07-31 08:54:38.421+00
0a51ade6-65f9-465d-9c1e-ddd046f62a0f	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 08:54:38.42+00	\N	ACTIVE	2025-07-31 08:54:38.421+00
userId-1	course-1	MANUAL	2025-07-31 08:54:47.849+00	\N	ACTIVE	2025-07-31 08:54:47.85+00
6fa56a47-5473-4fb4-9acc-46605ea9c6ae	course-1	MANUAL	2025-07-31 08:54:47.849+00	\N	ACTIVE	2025-07-31 08:54:47.85+00
0a51ade6-65f9-465d-9c1e-ddd046f62a0f	course-1	MANUAL	2025-07-31 08:54:47.849+00	\N	ACTIVE	2025-07-31 08:54:47.85+00
userId-1	course-2	MANUAL	2025-07-31 08:55:00.163+00	\N	ACTIVE	2025-07-31 08:55:00.166+00
6fa56a47-5473-4fb4-9acc-46605ea9c6ae	course-2	MANUAL	2025-07-31 08:55:00.163+00	\N	ACTIVE	2025-07-31 08:55:00.166+00
dabd8330-857f-494d-9210-7e5dd0855930	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 09:32:39.796+00	\N	ACTIVE	2025-07-31 09:32:39.797+00
4c4cfde2-4540-40ea-acee-8d274f20f800	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 09:32:39.796+00	\N	ACTIVE	2025-07-31 09:32:39.797+00
dabd8330-857f-494d-9210-7e5dd0855930	course-2	MANUAL	2025-07-31 09:32:39.837+00	\N	ACTIVE	2025-07-31 09:32:39.837+00
4c4cfde2-4540-40ea-acee-8d274f20f800	course-2	MANUAL	2025-07-31 09:32:39.837+00	\N	ACTIVE	2025-07-31 09:32:39.837+00
dabd8330-857f-494d-9210-7e5dd0855930	course-1	MANUAL	2025-07-31 09:32:39.846+00	\N	ACTIVE	2025-07-31 09:32:39.847+00
4c4cfde2-4540-40ea-acee-8d274f20f800	course-1	MANUAL	2025-07-31 09:32:39.846+00	\N	ACTIVE	2025-07-31 09:32:39.847+00
5d9c8081-5c53-474a-ac0c-73e94047da8a	course-1	MANUAL	2025-07-31 11:48:42.955+00	\N	ACTIVE	2025-07-31 11:48:42.956+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	course-1	MANUAL	2025-07-31 09:58:14.34+00	\N	ACTIVE	2025-07-31 09:58:14.341+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 09:58:14.856+00	\N	ACTIVE	2025-07-31 09:58:14.857+00
4cad7df7-af75-491b-925d-3361386e58b0	course-1	MANUAL	2025-07-31 11:48:42.955+00	\N	ACTIVE	2025-07-31 11:48:42.956+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	course-2	MANUAL	2025-07-31 09:58:15.469+00	\N	ACTIVE	2025-07-31 09:58:15.47+00
cae3dc9b-7d0d-42c2-a792-03571a3efe0a	course-1	MANUAL	2025-07-31 12:20:56.661+00	\N	ACTIVE	2025-07-31 12:20:56.662+00
da8d29f5-4280-46f0-b40b-f823a1696d02	course-2	MANUAL	2025-07-31 10:49:04.368+00	\N	ACTIVE	2025-07-31 10:49:04.37+00
b1936e0d-9d9c-44da-92c6-ae54bf308630	course-1	MANUAL	2025-07-31 12:20:56.661+00	\N	ACTIVE	2025-07-31 12:20:56.662+00
da8d29f5-4280-46f0-b40b-f823a1696d02	course-1	MANUAL	2025-07-31 10:49:04.926+00	\N	ACTIVE	2025-07-31 10:49:04.927+00
da8d29f5-4280-46f0-b40b-f823a1696d02	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 10:49:04.953+00	\N	ACTIVE	2025-07-31 10:49:04.954+00
c95ecf19-a941-46d2-a97d-937fcb6dcacb	course-1	MANUAL	2025-07-31 12:20:56.661+00	\N	ACTIVE	2025-07-31 12:20:56.662+00
9812918e-cf74-4192-a780-709c58713c5b	course-2	MANUAL	2025-07-31 11:42:11.846+00	\N	ACTIVE	2025-07-31 11:42:11.847+00
9812918e-cf74-4192-a780-709c58713c5b	course-1	MANUAL	2025-07-31 11:42:24.498+00	\N	ACTIVE	2025-07-31 11:42:24.499+00
9812918e-cf74-4192-a780-709c58713c5b	febb06cd-9b18-45cc-a746-66968d889afd	MANUAL	2025-07-31 11:42:35.683+00	\N	ACTIVE	2025-07-31 11:42:35.684+00
b1a8a301-2f87-4a55-8c60-62e0b39fa70c	course-1	MANUAL	2025-08-01 04:37:42.648+00	\N	ACTIVE	2025-08-01 04:37:42.649+00
46626712-c9c2-41ff-ac4c-36f8ca86ab59	course-2	MANUAL	2025-08-01 04:53:04.734+00	\N	ACTIVE	2025-08-01 04:53:04.735+00
b1936e0d-9d9c-44da-92c6-ae54bf308630	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 04:53:18.715+00	\N	ACTIVE	2025-08-01 04:53:18.715+00
3bc105a8-a80d-453e-9758-a15b7dccfaff	course-2	MANUAL	2025-08-01 05:10:38.566+00	\N	ACTIVE	2025-08-01 05:10:38.567+00
8da2cf83-c9fd-4a16-b3e6-5d9342411941	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:18:52.819+00	\N	ACTIVE	2025-08-01 05:18:52.82+00
9812918e-cf74-4192-a780-709c58713c5b	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:18:52.819+00	\N	ACTIVE	2025-08-01 05:18:52.82+00
46626712-c9c2-41ff-ac4c-36f8ca86ab59	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:18:52.819+00	\N	ACTIVE	2025-08-01 05:18:52.82+00
821782a3-a822-4297-aeab-66cf03550bec	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:18:52.819+00	\N	ACTIVE	2025-08-01 05:18:52.82+00
userId-2	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:20:02.136+00	\N	ACTIVE	2025-08-01 05:20:02.137+00
userId-3	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:20:02.136+00	\N	ACTIVE	2025-08-01 05:20:02.137+00
65246d1c-3fed-498d-8db4-e8f90623eb27	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:22:07.791+00	\N	ACTIVE	2025-08-01 05:22:07.792+00
7c579f6a-9da1-4366-8e53-acea376a11da	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:25:47.633+00	\N	ACTIVE	2025-08-01 05:25:47.634+00
7c579f6a-9da1-4366-8e53-acea376a11da	8db10728-1758-4984-a4e7-0587a2e57161	MANUAL	2025-08-01 05:25:47.64+00	\N	ACTIVE	2025-08-01 05:25:47.641+00
a626ac2c-8391-4c11-8143-40032cb949ed	course-2	MANUAL	2025-08-01 05:29:10.935+00	\N	ACTIVE	2025-08-01 05:29:10.936+00
a626ac2c-8391-4c11-8143-40032cb949ed	course-1	MANUAL	2025-08-01 05:29:10.889+00	\N	ACTIVE	2025-08-01 05:29:10.889+00
a626ac2c-8391-4c11-8143-40032cb949ed	08819eae-f9fb-4d2d-bcf7-48bdc443c820	MANUAL	2025-08-01 05:29:10.906+00	\N	ACTIVE	2025-08-01 05:29:10.907+00
\.


--
-- Data for Name: user_course_progress; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_course_progress (id, user_id, course_id, progress, completed, completed_at, time_spent, last_accessed, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: user_lesson_progress; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_lesson_progress (id, user_id, lesson_id, completed, completed_at, created_at, updated_at, progress, last_accessed) FROM stdin;
ulp-1	userId-1	lesson-1	t	\N	2025-07-29 06:11:59.699+00	2025-07-29 06:11:59.699+00	100	\N
ulp-2	userId-2	lesson-2	f	\N	2025-07-29 06:11:59.699+00	2025-07-29 06:11:59.699+00	50	\N
\.


--
-- Data for Name: user_module_progress; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_module_progress (id, user_id, module_id, completed, completed_at, last_accessed, progress) FROM stdin;
ump-1	userId-1	module-1	t	\N	\N	0
ump-2	userId-2	module-2	f	\N	\N	0
\.


--
-- Data for Name: user_quiz_attempts; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_quiz_attempts (id, user_id, quiz_id, score, passed, attempt_date, remarks, submitted_at, last_accessed, status) FROM stdin;
attempt-1	userId-1	quiz-1	85	t	2025-07-29 06:12:14.932+00	Good understanding of JS basics.	\N	\N	COMPLETED
attempt-2	userId-2	quiz-2	55	t	2025-07-29 06:12:14.932+00	Decent function knowledge.	\N	\N	COMPLETED
\.


--
-- Data for Name: user_roles; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.user_roles (user_id, role) FROM stdin;
userId-1	admin
userId-2	instructor
3bc105a8-a80d-453e-9758-a15b7dccfaff	user
8da2cf83-c9fd-4a16-b3e6-5d9342411941	user
821782a3-a822-4297-aeab-66cf03550bec	user
dabd8330-857f-494d-9210-7e5dd0855930	user
4c4cfde2-4540-40ea-acee-8d274f20f800	user
65246d1c-3fed-498d-8db4-e8f90623eb27	admin
7c579f6a-9da1-4366-8e53-acea376a11da	instructor
a626ac2c-8391-4c11-8143-40032cb949ed	instructor
6fa56a47-5473-4fb4-9acc-46605ea9c6ae	admin
b1a8a301-2f87-4a55-8c60-62e0b39fa70c	instructor
c95ecf19-a941-46d2-a97d-937fcb6dcacb	instructor
userId-3	instructor
46626712-c9c2-41ff-ac4c-36f8ca86ab59	user
350b95e8-f27c-4a07-b362-a343acc07a86	user
0a51ade6-65f9-465d-9c1e-ddd046f62a0f	admin
da8d29f5-4280-46f0-b40b-f823a1696d02	instructor
9812918e-cf74-4192-a780-709c58713c5b	user
5d9c8081-5c53-474a-ac0c-73e94047da8a	admin
4cad7df7-af75-491b-925d-3361386e58b0	admin
cae3dc9b-7d0d-42c2-a792-03571a3efe0a	instructor
b1936e0d-9d9c-44da-92c6-ae54bf308630	instructor
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: avnadmin
--

COPY public.users (id, first_name, last_name, email, phone, password, auth_provider, provider_id, gender, last_login, created_at, updated_at, image, dob, bio, deleted_at, location, "createdBy", "updatedBy", timezone) FROM stdin;
userId-1	John	Doe	john@example.com	1234567890	securehashedpwd	local	\N	\N	\N	2025-07-29 06:11:30.622+00	\N	\N	1990-01-01 00:00:00	\N	\N	\N	\N	\N	America/Los_Angeles
userId-2	Jane	Smith	jane@example.com	9876543210	securehashedpwd	local	\N	\N	\N	2025-07-29 06:11:30.622+00	\N	\N	1992-02-02 00:00:00	\N	\N	\N	\N	\N	America/Los_Angeles
userId-3	Md	Zubair	zubi@example.com	9876587210	securehashedpwd	local	\N	\N	\N	2025-07-29 06:11:30.622+00	\N	\N	1992-02-02 00:00:00	\N	\N	\N	\N	\N	America/Los_Angeles
5d9c8081-5c53-474a-ac0c-73e94047da8a	Paul	Michael	paulmichael@creditoracademy.com		$2b$10$.oKlB4mi5xB4KEbS6IM2y.UgbWg2C//XQ8B/GEIZaYRr51PeSPZi.	local	\N	\N	\N	2025-07-31 11:41:40.323+00	\N		2025-07-31 11:41:40.169	\N	\N	\N	\N	\N	America/Los_Angeles
0a51ade6-65f9-465d-9c1e-ddd046f62a0f	Komal	Giri	komal@creditoracademy.com		$2b$10$HCD2hJcUQeE0cM/4xNTUvOr9bi4i6H4OfmaWuc1cjSCtqynVdgW/K	local	\N	\N	\N	2025-07-29 06:26:47.455+00	2025-08-02 05:30:23.251+00		2025-07-29 06:26:47.3	\N	\N	\N	\N	\N	America/Los_Angeles
8da2cf83-c9fd-4a16-b3e6-5d9342411941	mayank	Arya	arya@creditoracademy.com		$2b$10$agV7OkoBoNmYzVt0YmgjBes.R7f5zF3Bzyu72Jlaca2J17SXkqqhS	local	\N	\N	\N	2025-07-29 06:19:39.261+00	\N		2025-07-29 06:19:38.987	\N	\N	\N	\N	\N	America/Los_Angeles
46626712-c9c2-41ff-ac4c-36f8ca86ab59	abhishek	anil	sayabhi2002work@gmail.com		$2b$10$wx3Gq4lNEYh2II34PVY3KuF4feuVDyPDDRGRdL8WDhGpxjdepMRvm	local	\N	\N	\N	2025-07-31 09:17:26.73+00	2025-08-02 00:04:48.155+00		2025-07-31 09:17:26.576	\N	\N	\N	\N	\N	Europe/London
b1a8a301-2f87-4a55-8c60-62e0b39fa70c	Vansh	Dhiman	vansh@creditoracademy.com		$2b$10$JijvrpnmHG20pqXgn9hT8uhttrrsdn2kjbKogjoy2hzZX2.mWCtm2	local	\N	\N	\N	2025-08-01 04:37:28.126+00	2025-08-01 04:50:58.829+00		2025-08-01 04:37:27.971	\N	\N	\N	\N	\N	America/Los_Angeles
6fa56a47-5473-4fb4-9acc-46605ea9c6ae	Deepraj	mahale	deepraj@creditoracademy.com		$2b$10$mn7XYf6eliqhDJ6CLgGSeuXZ.UC7X.RmnwGDYOStclJ5zYdt0VzJa	local	\N	\N	\N	2025-07-29 09:10:52.325+00	2025-08-02 06:26:54.278+00		2025-07-29 09:10:52.157	\N	\N	\N	\N	\N	America/New_York
9812918e-cf74-4192-a780-709c58713c5b	mausam	jha	ayush@creditoracademy.com	9999999999	$2b$10$Mz7aduy.GdkLpoOAwKwxE.3jX6S7bjJjfOMnKVyk1zEj36tg9f/w.	local	\N	\N	\N	2025-07-31 11:36:59.677+00	2025-08-02 06:58:32.464+00		2025-07-31 11:36:59.37	\N	\N	\N	\N	\N	America/Denver
821782a3-a822-4297-aeab-66cf03550bec	Prerna	Mishra	prerna@creditoracademy.com		$2b$10$FKZ1t2c433AlINIrS29EBex66XGfrgPKaMPgJdd9ivTDujVuyS7DG	local	\N	\N	\N	2025-07-31 08:47:50.379+00	2025-08-01 05:05:22.417+00		2025-07-31 08:47:50.074	\N	\N	\N	\N	\N	Europe/London
dabd8330-857f-494d-9210-7e5dd0855930	Sahil	Sinha	sahil@creditoracademy.com		$2b$10$U3PSEjZdFtztf6wcQ5wUbO63LhYWpfWEXFJWHpBPW3s3D21zCQHVe	local	\N	\N	\N	2025-07-31 09:14:39.721+00	2025-08-01 05:13:43.213+00		2025-07-31 09:14:39.568	\N	\N	\N	\N	\N	America/Denver
350b95e8-f27c-4a07-b362-a343acc07a86	ashutosh	kandpal	ashutoshkandpal240@gmail.com		$2b$10$cylYWWSGE3YaadgfhNVYJe5XGB0XVspoU/.gE9OSS//Tjh/YMxNYa	local	\N	\N	\N	2025-08-01 12:23:53.035+00	\N		2025-08-01 12:23:52.882	\N	\N	\N	\N	\N	America/Los_Angeles
cae3dc9b-7d0d-42c2-a792-03571a3efe0a	Deepanshu	Pal	dpal48551@gmail.com		$2b$10$a1BDG9jZwU7cDRdO8kuacuf8JF56RhGSc0n8Bp8nR.5OqL0TRpE7C	local	\N	\N	\N	2025-07-29 07:23:56.776+00	\N		2025-07-29 07:23:56.451	\N	\N	\N	\N	\N	America/Los_Angeles
da8d29f5-4280-46f0-b40b-f823a1696d02	Tanu	Shri	tanu@creditoracademy.com		$2b$10$FYJkWzf/0yofjgMWTBg7.uzY0/KQtBe0D9uDOpPX.mJf/xttGbr0G	local	\N	\N	\N	2025-07-29 07:27:16.018+00	2025-08-01 11:16:17.446+00		2025-07-29 07:27:15.712	\N	\N	\N	\N	\N	America/Los_Angeles
65246d1c-3fed-498d-8db4-e8f90623eb27	mausam	jha	mausam@creditoracademy.com	9999999999	$2b$10$s4A2MX2PmhgafnESCI3Nvek.S5.ZgZjHf4VFs8j5UClnPVkw6ctNm	local	\N	\N	\N	2025-07-29 06:55:43.542+00	2025-08-02 05:01:16.172+00		2025-07-29 06:55:43.23	\N	\N	\N	\N	\N	America/Denver
7c579f6a-9da1-4366-8e53-acea376a11da	Ashutosh	Kandpal	ashutosh@creditoracademy.com		$2b$10$fMHrdEBczpMANu6Nk8LEZeVMIOdBK1R20inQb29j5X8WgyQaeNooC	local	\N	\N	\N	2025-07-31 08:52:39.678+00	\N		2025-07-31 08:52:39.372	\N	\N	\N	\N	\N	America/Los_Angeles
4c4cfde2-4540-40ea-acee-8d274f20f800	Rahul	Sengupta	rahul@creditoracademy.com		$2b$10$WHlCaAMW1rLn8Qb9xFAKTOkifQAgPyV1RmxZ19MGGtT97d.461VyS	local	\N	\N	\N	2025-07-31 09:14:41.925+00	\N		2025-07-31 09:14:41.772	\N	\N	\N	\N	\N	America/Los_Angeles
c95ecf19-a941-46d2-a97d-937fcb6dcacb	Deepanshu	Pal	deepanshu@creditoracademy.com		$2b$10$XI8iFVSMZTHL3kq.Ob0S3uk8Baj5x4Bd27BKc5vYUvEELglGuwKE.	local	\N	\N	\N	2025-07-31 12:17:29.264+00	2025-08-02 09:02:53.831+00		2025-07-31 12:17:28.731	\N	\N	\N	\N	\N	America/Denver
b1936e0d-9d9c-44da-92c6-ae54bf308630	Sumit	Parmar	sumit@creditoracademy.com		$2b$10$Cg3lIy.qoBWQPe2XMXpi/eUweHci91DV8Oy17MTZdnze7jYrpjwnG	local	\N	\N	\N	2025-07-31 12:19:16.687+00	2025-08-01 04:47:01.914+00		2025-07-31 12:19:16.534	\N	\N	\N	\N	\N	America/Denver
a626ac2c-8391-4c11-8143-40032cb949ed	Tanu	Shr	tanushri98371@gmail.com		$2b$10$K7rmdq4OgnNJbPDDs9HXcuXbbwAgiNUgmSaqFvVa0CDHRLwOHgB5a	local	\N	\N	\N	2025-08-01 05:28:33.446+00	\N		2025-08-01 05:28:33.14	\N	\N	\N	\N	\N	America/Los_Angeles
3bc105a8-a80d-453e-9758-a15b7dccfaff	Rishab	Chauhan	rishab@creditoracademy.com		$2b$10$XJhWZrFCosWh7wBEvzk4WenrppNQcABUMWIttpbavqvvfs44IAHKO	local	\N	\N	\N	2025-08-01 05:06:25.597+00	2025-08-01 06:01:14.341+00		2025-08-01 05:06:25.443	\N	\N	\N	\N	\N	America/Los_Angeles
4cad7df7-af75-491b-925d-3361386e58b0	Samir	Kumar	samir@creditoracademy.com		$2b$10$6go7v9ejXZBndjYl7CXEReOgprgUExJsRPi1LIkvYWdTSUlsTb5si	local	\N	\N	\N	2025-07-31 11:39:26.616+00	2025-08-01 12:14:07.666+00		2025-07-31 11:39:26.463	\N	\N	\N	\N	\N	America/Denver
\.


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: activity_log activity_log_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.activity_log
    ADD CONSTRAINT activity_log_pkey PRIMARY KEY (id);


--
-- Name: assignment_questions assignment_questions_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignment_questions
    ADD CONSTRAINT assignment_questions_pkey PRIMARY KEY (id);


--
-- Name: assignment_submission assignment_submission_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignment_submission
    ADD CONSTRAINT assignment_submission_pkey PRIMARY KEY (id);


--
-- Name: assignments assignments_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignments
    ADD CONSTRAINT assignments_pkey PRIMARY KEY (id);


--
-- Name: badges badges_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.badges
    ADD CONSTRAINT badges_pkey PRIMARY KEY (id);


--
-- Name: block_types block_types_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.block_types
    ADD CONSTRAINT block_types_pkey PRIMARY KEY (id);


--
-- Name: catalog_courses catalog_courses_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.catalog_courses
    ADD CONSTRAINT catalog_courses_pkey PRIMARY KEY (catalog_id, course_id);


--
-- Name: catalogs catalogs_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.catalogs
    ADD CONSTRAINT catalogs_pkey PRIMARY KEY (id);


--
-- Name: certificates certificates_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.certificates
    ADD CONSTRAINT certificates_pkey PRIMARY KEY (id);


--
-- Name: chat_message chat_message_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chat_message
    ADD CONSTRAINT chat_message_pkey PRIMARY KEY (id);


--
-- Name: chatbot_questions chatbot_questions_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chatbot_questions
    ADD CONSTRAINT chatbot_questions_pkey PRIMARY KEY (id);


--
-- Name: chatbot_sections chatbot_sections_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chatbot_sections
    ADD CONSTRAINT chatbot_sections_pkey PRIMARY KEY (id);


--
-- Name: comment comment_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.comment
    ADD CONSTRAINT comment_pkey PRIMARY KEY (id);


--
-- Name: contactus contactus_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.contactus
    ADD CONSTRAINT contactus_pkey PRIMARY KEY (id);


--
-- Name: conversations conversations_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.conversations
    ADD CONSTRAINT conversations_pkey PRIMARY KEY (conv_id);


--
-- Name: course_admins course_admins_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_admins
    ADD CONSTRAINT course_admins_pkey PRIMARY KEY (course_id, user_id);


--
-- Name: course_instructors course_instructors_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_instructors
    ADD CONSTRAINT course_instructors_pkey PRIMARY KEY (course_id, user_id);


--
-- Name: course_reviews course_reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_reviews
    ADD CONSTRAINT course_reviews_pkey PRIMARY KEY (id);


--
-- Name: courses courses_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_pkey PRIMARY KEY (id);


--
-- Name: debate_participants debate_participants_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_participants
    ADD CONSTRAINT debate_participants_pkey PRIMARY KEY (id);


--
-- Name: debate_response debate_response_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_response
    ADD CONSTRAINT debate_response_pkey PRIMARY KEY (id);


--
-- Name: debates debates_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debates
    ADD CONSTRAINT debates_pkey PRIMARY KEY (id);


--
-- Name: engagement engagement_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.engagement
    ADD CONSTRAINT engagement_pkey PRIMARY KEY (id);


--
-- Name: essay_submissions essay_submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.essay_submissions
    ADD CONSTRAINT essay_submissions_pkey PRIMARY KEY (id);


--
-- Name: essays essays_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.essays
    ADD CONSTRAINT essays_pkey PRIMARY KEY (id);


--
-- Name: event_participant event_participant_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event_participant
    ADD CONSTRAINT event_participant_pkey PRIMARY KEY (id);


--
-- Name: event event_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event
    ADD CONSTRAINT event_pkey PRIMARY KEY (id);


--
-- Name: group_member group_member_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_member
    ADD CONSTRAINT group_member_pkey PRIMARY KEY (id);


--
-- Name: group_message group_message_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_message
    ADD CONSTRAINT group_message_pkey PRIMARY KEY (id);


--
-- Name: group_post group_post_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_post
    ADD CONSTRAINT group_post_pkey PRIMARY KEY (id);


--
-- Name: groups groups_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.groups
    ADD CONSTRAINT groups_pkey PRIMARY KEY (id);


--
-- Name: lesson_blocks lesson_blocks_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lesson_blocks
    ADD CONSTRAINT lesson_blocks_pkey PRIMARY KEY (id);


--
-- Name: lessons lessons_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_pkey PRIMARY KEY (id);


--
-- Name: like like_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public."like"
    ADD CONSTRAINT like_pkey PRIMARY KEY (id);


--
-- Name: logs logs_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_pkey PRIMARY KEY (id);


--
-- Name: modules modules_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.modules
    ADD CONSTRAINT modules_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: payments payments_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_pkey PRIMARY KEY (id);


--
-- Name: question_options question_options_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.question_options
    ADD CONSTRAINT question_options_pkey PRIMARY KEY (id);


--
-- Name: quiz_question_responses quiz_question_responses_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quiz_question_responses
    ADD CONSTRAINT quiz_question_responses_pkey PRIMARY KEY (id);


--
-- Name: quiz_questions quiz_questions_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quiz_questions
    ADD CONSTRAINT quiz_questions_pkey PRIMARY KEY (id);


--
-- Name: quizzes quizzes_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quizzes
    ADD CONSTRAINT quizzes_pkey PRIMARY KEY (id);


--
-- Name: recurrence_exception recurrence_exception_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.recurrence_exception
    ADD CONSTRAINT recurrence_exception_pkey PRIMARY KEY (id);


--
-- Name: recurrence_rule recurrence_rule_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.recurrence_rule
    ADD CONSTRAINT recurrence_rule_pkey PRIMARY KEY (id);


--
-- Name: reminder reminder_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.reminder
    ADD CONSTRAINT reminder_pkey PRIMARY KEY (id);


--
-- Name: resource resource_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.resource
    ADD CONSTRAINT resource_pkey PRIMARY KEY (id);


--
-- Name: support_ticket support_ticket_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT support_ticket_pkey PRIMARY KEY (id);


--
-- Name: templates templates_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.templates
    ADD CONSTRAINT templates_pkey PRIMARY KEY (id);


--
-- Name: ticket_reply ticket_reply_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.ticket_reply
    ADD CONSTRAINT ticket_reply_pkey PRIMARY KEY (id);


--
-- Name: user_badges user_badges_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_pkey PRIMARY KEY (id);


--
-- Name: user_catalog_access user_catalog_access_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_catalog_access
    ADD CONSTRAINT user_catalog_access_pkey PRIMARY KEY (id);


--
-- Name: user_course_access user_course_access_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_access
    ADD CONSTRAINT user_course_access_pkey PRIMARY KEY (user_id, course_id);


--
-- Name: user_course_progress user_course_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_progress
    ADD CONSTRAINT user_course_progress_pkey PRIMARY KEY (id);


--
-- Name: user_lesson_progress user_lesson_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_lesson_progress
    ADD CONSTRAINT user_lesson_progress_pkey PRIMARY KEY (id);


--
-- Name: user_module_progress user_module_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_module_progress
    ADD CONSTRAINT user_module_progress_pkey PRIMARY KEY (id);


--
-- Name: user_quiz_attempts user_quiz_attempts_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_quiz_attempts
    ADD CONSTRAINT user_quiz_attempts_pkey PRIMARY KEY (id);


--
-- Name: user_roles user_roles_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_pkey PRIMARY KEY (user_id, role);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: activity_log_action_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX activity_log_action_idx ON public.activity_log USING btree (action);


--
-- Name: activity_log_createdAt_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "activity_log_createdAt_idx" ON public.activity_log USING btree ("createdAt");


--
-- Name: activity_log_userId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "activity_log_userId_idx" ON public.activity_log USING btree ("userId");


--
-- Name: assignment_submission_assignment_id_student_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX assignment_submission_assignment_id_student_id_key ON public.assignment_submission USING btree (assignment_id, student_id);


--
-- Name: catalog_courses_catalog_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX catalog_courses_catalog_id_idx ON public.catalog_courses USING btree (catalog_id);


--
-- Name: catalog_courses_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX catalog_courses_course_id_idx ON public.catalog_courses USING btree (course_id);


--
-- Name: catalogs_name_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX catalogs_name_idx ON public.catalogs USING btree (name);


--
-- Name: catalogs_name_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX catalogs_name_key ON public.catalogs USING btree (name);


--
-- Name: certificates_uniqueCode_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX "certificates_uniqueCode_key" ON public.certificates USING btree ("uniqueCode");


--
-- Name: certificates_user_id_course_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX certificates_user_id_course_id_key ON public.certificates USING btree (user_id, course_id);


--
-- Name: chatbot_questions_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX chatbot_questions_course_id_idx ON public.chatbot_questions USING btree (course_id);


--
-- Name: chatbot_questions_lesson_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX chatbot_questions_lesson_id_idx ON public.chatbot_questions USING btree (lesson_id);


--
-- Name: chatbot_questions_section_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX chatbot_questions_section_id_idx ON public.chatbot_questions USING btree (section_id);


--
-- Name: chatbot_sections_name_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX chatbot_sections_name_idx ON public.chatbot_sections USING btree (name);


--
-- Name: chatbot_sections_name_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX chatbot_sections_name_key ON public.chatbot_sections USING btree (name);


--
-- Name: contactus_email_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX contactus_email_idx ON public.contactus USING btree (email);


--
-- Name: course_admins_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_admins_course_id_idx ON public.course_admins USING btree (course_id);


--
-- Name: course_admins_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_admins_user_id_idx ON public.course_admins USING btree (user_id);


--
-- Name: course_instructors_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_instructors_course_id_idx ON public.course_instructors USING btree (course_id);


--
-- Name: course_instructors_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_instructors_user_id_idx ON public.course_instructors USING btree (user_id);


--
-- Name: course_reviews_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_reviews_course_id_idx ON public.course_reviews USING btree (course_id);


--
-- Name: course_reviews_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX course_reviews_user_id_idx ON public.course_reviews USING btree (user_id);


--
-- Name: courses_course_status_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX courses_course_status_idx ON public.courses USING btree (course_status);


--
-- Name: courses_instructor_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX courses_instructor_id_idx ON public.courses USING btree (instructor_id);


--
-- Name: debate_participants_debate_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debate_participants_debate_id_idx ON public.debate_participants USING btree (debate_id);


--
-- Name: debate_participants_debate_id_user_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX debate_participants_debate_id_user_id_key ON public.debate_participants USING btree (debate_id, user_id);


--
-- Name: debate_participants_group_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debate_participants_group_idx ON public.debate_participants USING btree ("group");


--
-- Name: debate_participants_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debate_participants_user_id_idx ON public.debate_participants USING btree (user_id);


--
-- Name: debate_response_debate_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debate_response_debate_id_idx ON public.debate_response USING btree (debate_id);


--
-- Name: debates_module_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debates_module_id_idx ON public.debates USING btree (module_id);


--
-- Name: debates_status_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX debates_status_idx ON public.debates USING btree (status);


--
-- Name: engagement_res_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX engagement_res_id_idx ON public.engagement USING btree (res_id);


--
-- Name: engagement_res_id_user_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX engagement_res_id_user_id_key ON public.engagement USING btree (res_id, user_id);


--
-- Name: engagement_type_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX engagement_type_idx ON public.engagement USING btree (type);


--
-- Name: engagement_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX engagement_user_id_idx ON public.engagement USING btree (user_id);


--
-- Name: essay_submissions_essay_id_student_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX essay_submissions_essay_id_student_id_key ON public.essay_submissions USING btree (essay_id, student_id);


--
-- Name: event_participant_eventId_userId_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX "event_participant_eventId_userId_key" ON public.event_participant USING btree ("eventId", "userId");


--
-- Name: group_member_user_id_group_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX group_member_user_id_group_id_key ON public.group_member USING btree (user_id, group_id);


--
-- Name: lesson_blocks_lesson_id_order_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX lesson_blocks_lesson_id_order_key ON public.lesson_blocks USING btree (lesson_id, "order");


--
-- Name: like_post_id_user_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX like_post_id_user_id_key ON public."like" USING btree (post_id, user_id);


--
-- Name: logs_action_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX logs_action_idx ON public.logs USING btree (action);


--
-- Name: logs_entity_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX logs_entity_idx ON public.logs USING btree (entity);


--
-- Name: logs_timestamp_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX logs_timestamp_idx ON public.logs USING btree ("timestamp");


--
-- Name: logs_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX logs_user_id_idx ON public.logs USING btree (user_id);


--
-- Name: modules_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX modules_course_id_idx ON public.modules USING btree (course_id);


--
-- Name: notifications_related_type_related_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX notifications_related_type_related_id_idx ON public.notifications USING btree (related_type, related_id);


--
-- Name: notifications_type_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX notifications_type_idx ON public.notifications USING btree (type);


--
-- Name: notifications_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX notifications_user_id_idx ON public.notifications USING btree (user_id);


--
-- Name: order_items_catalogId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "order_items_catalogId_idx" ON public.order_items USING btree ("catalogId");


--
-- Name: order_items_courseId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "order_items_courseId_idx" ON public.order_items USING btree ("courseId");


--
-- Name: order_items_order_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX order_items_order_id_idx ON public.order_items USING btree (order_id);


--
-- Name: orders_order_date_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX orders_order_date_idx ON public.orders USING btree (order_date);


--
-- Name: orders_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX orders_user_id_idx ON public.orders USING btree (user_id);


--
-- Name: payments_order_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX payments_order_id_idx ON public.payments USING btree (order_id);


--
-- Name: payments_order_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX payments_order_id_key ON public.payments USING btree (order_id);


--
-- Name: payments_transaction_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX payments_transaction_id_idx ON public.payments USING btree (transaction_id);


--
-- Name: question_options_questionId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "question_options_questionId_idx" ON public.question_options USING btree ("questionId");


--
-- Name: quiz_question_responses_attemptId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "quiz_question_responses_attemptId_idx" ON public.quiz_question_responses USING btree ("attemptId");


--
-- Name: quiz_question_responses_questionId_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX "quiz_question_responses_questionId_idx" ON public.quiz_question_responses USING btree ("questionId");


--
-- Name: quiz_questions_quiz_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX quiz_questions_quiz_id_idx ON public.quiz_questions USING btree (quiz_id);


--
-- Name: quizzes_module_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX quizzes_module_id_idx ON public.quizzes USING btree (module_id);


--
-- Name: recurrence_exception_eventId_occurrence_date_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX "recurrence_exception_eventId_occurrence_date_key" ON public.recurrence_exception USING btree ("eventId", occurrence_date);


--
-- Name: recurrence_rule_eventId_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX "recurrence_rule_eventId_key" ON public.recurrence_rule USING btree ("eventId");


--
-- Name: resource_group_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX resource_group_id_idx ON public.resource USING btree (group_id);


--
-- Name: resource_module_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX resource_module_id_idx ON public.resource USING btree (module_id);


--
-- Name: resource_resource_type_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX resource_resource_type_idx ON public.resource USING btree (resource_type);


--
-- Name: support_ticket_status_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX support_ticket_status_idx ON public.support_ticket USING btree (status);


--
-- Name: support_ticket_student_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX support_ticket_student_id_idx ON public.support_ticket USING btree (student_id);


--
-- Name: ticket_reply_sender_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX ticket_reply_sender_id_idx ON public.ticket_reply USING btree (sender_id);


--
-- Name: ticket_reply_ticket_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX ticket_reply_ticket_id_idx ON public.ticket_reply USING btree (ticket_id);


--
-- Name: user_badges_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_badges_user_id_idx ON public.user_badges USING btree (user_id);


--
-- Name: user_catalog_access_catalog_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_catalog_access_catalog_id_idx ON public.user_catalog_access USING btree (catalog_id);


--
-- Name: user_catalog_access_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_catalog_access_user_id_idx ON public.user_catalog_access USING btree (user_id);


--
-- Name: user_course_access_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_course_access_course_id_idx ON public.user_course_access USING btree (course_id);


--
-- Name: user_course_access_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_course_access_user_id_idx ON public.user_course_access USING btree (user_id);


--
-- Name: user_course_access_user_id_status_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_course_access_user_id_status_idx ON public.user_course_access USING btree (user_id, status);


--
-- Name: user_course_progress_course_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_course_progress_course_id_idx ON public.user_course_progress USING btree (course_id);


--
-- Name: user_course_progress_user_id_course_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX user_course_progress_user_id_course_id_key ON public.user_course_progress USING btree (user_id, course_id);


--
-- Name: user_course_progress_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_course_progress_user_id_idx ON public.user_course_progress USING btree (user_id);


--
-- Name: user_lesson_progress_lesson_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_lesson_progress_lesson_id_idx ON public.user_lesson_progress USING btree (lesson_id);


--
-- Name: user_lesson_progress_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_lesson_progress_user_id_idx ON public.user_lesson_progress USING btree (user_id);


--
-- Name: user_module_progress_module_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_module_progress_module_id_idx ON public.user_module_progress USING btree (module_id);


--
-- Name: user_module_progress_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_module_progress_user_id_idx ON public.user_module_progress USING btree (user_id);


--
-- Name: user_quiz_attempts_quiz_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_quiz_attempts_quiz_id_idx ON public.user_quiz_attempts USING btree (quiz_id);


--
-- Name: user_quiz_attempts_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_quiz_attempts_user_id_idx ON public.user_quiz_attempts USING btree (user_id);


--
-- Name: user_roles_role_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_roles_role_idx ON public.user_roles USING btree (role);


--
-- Name: user_roles_user_id_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX user_roles_user_id_idx ON public.user_roles USING btree (user_id);


--
-- Name: users_email_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX users_email_idx ON public.users USING btree (email);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_last_login_idx; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE INDEX users_last_login_idx ON public.users USING btree (last_login);


--
-- Name: users_provider_id_key; Type: INDEX; Schema: public; Owner: avnadmin
--

CREATE UNIQUE INDEX users_provider_id_key ON public.users USING btree (provider_id);


--
-- Name: activity_log activity_log_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.activity_log
    ADD CONSTRAINT "activity_log_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: assignment_questions assignment_questions_assignment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignment_questions
    ADD CONSTRAINT assignment_questions_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: assignment_submission assignment_submission_assignment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignment_submission
    ADD CONSTRAINT assignment_submission_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES public.assignments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: assignment_submission assignment_submission_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignment_submission
    ADD CONSTRAINT assignment_submission_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: assignments assignments_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.assignments
    ADD CONSTRAINT assignments_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: catalog_courses catalog_courses_catalog_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.catalog_courses
    ADD CONSTRAINT catalog_courses_catalog_id_fkey FOREIGN KEY (catalog_id) REFERENCES public.catalogs(id) ON DELETE CASCADE;


--
-- Name: catalog_courses catalog_courses_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.catalog_courses
    ADD CONSTRAINT catalog_courses_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- Name: certificates certificates_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.certificates
    ADD CONSTRAINT certificates_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: certificates certificates_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.certificates
    ADD CONSTRAINT certificates_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: chat_message chat_message_conversation_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chat_message
    ADD CONSTRAINT chat_message_conversation_id_fkey FOREIGN KEY (conversation_id) REFERENCES public.conversations(conv_id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: chat_message chat_message_receiver_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chat_message
    ADD CONSTRAINT chat_message_receiver_id_fkey FOREIGN KEY (receiver_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: chat_message chat_message_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chat_message
    ADD CONSTRAINT chat_message_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: chatbot_questions chatbot_questions_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chatbot_questions
    ADD CONSTRAINT chatbot_questions_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: chatbot_questions chatbot_questions_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chatbot_questions
    ADD CONSTRAINT chatbot_questions_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: chatbot_questions chatbot_questions_section_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.chatbot_questions
    ADD CONSTRAINT chatbot_questions_section_id_fkey FOREIGN KEY (section_id) REFERENCES public.chatbot_sections(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: comment comment_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.comment
    ADD CONSTRAINT comment_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.group_post(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: comment comment_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.comment
    ADD CONSTRAINT comment_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: conversations conversations_user1_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.conversations
    ADD CONSTRAINT conversations_user1_id_fkey FOREIGN KEY (user1_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: conversations conversations_user2_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.conversations
    ADD CONSTRAINT conversations_user2_id_fkey FOREIGN KEY (user2_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: course_admins course_admins_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_admins
    ADD CONSTRAINT course_admins_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: course_admins course_admins_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_admins
    ADD CONSTRAINT course_admins_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: course_instructors course_instructors_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_instructors
    ADD CONSTRAINT course_instructors_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- Name: course_instructors course_instructors_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_instructors
    ADD CONSTRAINT course_instructors_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: course_reviews course_reviews_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_reviews
    ADD CONSTRAINT course_reviews_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: course_reviews course_reviews_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.course_reviews
    ADD CONSTRAINT course_reviews_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: courses courses_instructor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.courses
    ADD CONSTRAINT courses_instructor_id_fkey FOREIGN KEY (instructor_id) REFERENCES public.users(id) ON DELETE SET NULL;


--
-- Name: debate_participants debate_participants_debate_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_participants
    ADD CONSTRAINT debate_participants_debate_id_fkey FOREIGN KEY (debate_id) REFERENCES public.debates(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: debate_participants debate_participants_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_participants
    ADD CONSTRAINT debate_participants_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: debate_response debate_response_debate_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_response
    ADD CONSTRAINT debate_response_debate_id_fkey FOREIGN KEY (debate_id) REFERENCES public.debates(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: debate_response debate_response_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debate_response
    ADD CONSTRAINT debate_response_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: debates debates_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.debates
    ADD CONSTRAINT debates_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: engagement engagement_res_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.engagement
    ADD CONSTRAINT engagement_res_id_fkey FOREIGN KEY (res_id) REFERENCES public.debate_response(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: engagement engagement_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.engagement
    ADD CONSTRAINT engagement_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: essay_submissions essay_submissions_essay_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.essay_submissions
    ADD CONSTRAINT essay_submissions_essay_id_fkey FOREIGN KEY (essay_id) REFERENCES public.essays(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: essay_submissions essay_submissions_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.essay_submissions
    ADD CONSTRAINT essay_submissions_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: essays essays_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.essays
    ADD CONSTRAINT essays_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: event event_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event
    ADD CONSTRAINT event_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: event event_creatorId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event
    ADD CONSTRAINT "event_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: event event_groupId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event
    ADD CONSTRAINT "event_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: event_participant event_participant_eventId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event_participant
    ADD CONSTRAINT "event_participant_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES public.event(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: event_participant event_participant_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.event_participant
    ADD CONSTRAINT "event_participant_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_member group_member_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_member
    ADD CONSTRAINT group_member_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_member group_member_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_member
    ADD CONSTRAINT group_member_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_message group_message_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_message
    ADD CONSTRAINT group_message_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_message group_message_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_message
    ADD CONSTRAINT group_message_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_post group_post_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_post
    ADD CONSTRAINT group_post_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: group_post group_post_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.group_post
    ADD CONSTRAINT group_post_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: lesson_blocks lesson_blocks_block_type_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lesson_blocks
    ADD CONSTRAINT lesson_blocks_block_type_id_fkey FOREIGN KEY (block_type_id) REFERENCES public.block_types(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lesson_blocks lesson_blocks_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lesson_blocks
    ADD CONSTRAINT lesson_blocks_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lesson_blocks lesson_blocks_template_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lesson_blocks
    ADD CONSTRAINT lesson_blocks_template_id_fkey FOREIGN KEY (template_id) REFERENCES public.templates(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lessons lessons_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.lessons
    ADD CONSTRAINT lessons_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: like like_post_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public."like"
    ADD CONSTRAINT like_post_id_fkey FOREIGN KEY (post_id) REFERENCES public.group_post(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: like like_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public."like"
    ADD CONSTRAINT like_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: logs logs_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.logs
    ADD CONSTRAINT logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: modules modules_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.modules
    ADD CONSTRAINT modules_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- Name: notifications notifications_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: order_items order_items_catalogId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "order_items_catalogId_fkey" FOREIGN KEY ("catalogId") REFERENCES public.catalogs(id) ON DELETE CASCADE;


--
-- Name: order_items order_items_courseId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT "order_items_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- Name: order_items order_items_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE CASCADE;


--
-- Name: orders orders_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: payments payments_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.payments
    ADD CONSTRAINT payments_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: question_options question_options_questionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.question_options
    ADD CONSTRAINT "question_options_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES public.quiz_questions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: quiz_question_responses quiz_question_responses_attemptId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quiz_question_responses
    ADD CONSTRAINT "quiz_question_responses_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES public.user_quiz_attempts(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: quiz_question_responses quiz_question_responses_questionId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quiz_question_responses
    ADD CONSTRAINT "quiz_question_responses_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES public.quiz_questions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: quiz_questions quiz_questions_quiz_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quiz_questions
    ADD CONSTRAINT quiz_questions_quiz_id_fkey FOREIGN KEY (quiz_id) REFERENCES public.quizzes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: quizzes quizzes_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.quizzes
    ADD CONSTRAINT quizzes_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: recurrence_exception recurrence_exception_eventId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.recurrence_exception
    ADD CONSTRAINT "recurrence_exception_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES public.event(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: recurrence_rule recurrence_rule_eventId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.recurrence_rule
    ADD CONSTRAINT "recurrence_rule_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES public.event(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reminder reminder_eventId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.reminder
    ADD CONSTRAINT "reminder_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES public.event(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reminder reminder_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.reminder
    ADD CONSTRAINT "reminder_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: resource resource_group_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.resource
    ADD CONSTRAINT resource_group_id_fkey FOREIGN KEY (group_id) REFERENCES public.groups(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: resource resource_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.resource
    ADD CONSTRAINT resource_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: support_ticket support_ticket_student_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.support_ticket
    ADD CONSTRAINT support_ticket_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: templates templates_block_type_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.templates
    ADD CONSTRAINT templates_block_type_id_fkey FOREIGN KEY (block_type_id) REFERENCES public.block_types(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: ticket_reply ticket_reply_sender_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.ticket_reply
    ADD CONSTRAINT ticket_reply_sender_id_fkey FOREIGN KEY (sender_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ticket_reply ticket_reply_ticket_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.ticket_reply
    ADD CONSTRAINT ticket_reply_ticket_id_fkey FOREIGN KEY (ticket_id) REFERENCES public.support_ticket(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_badges user_badges_badge_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_badge_id_fkey FOREIGN KEY (badge_id) REFERENCES public.badges(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_badges user_badges_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_badges
    ADD CONSTRAINT user_badges_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_catalog_access user_catalog_access_catalog_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_catalog_access
    ADD CONSTRAINT user_catalog_access_catalog_id_fkey FOREIGN KEY (catalog_id) REFERENCES public.catalogs(id) ON DELETE CASCADE;


--
-- Name: user_catalog_access user_catalog_access_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_catalog_access
    ADD CONSTRAINT user_catalog_access_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: user_course_access user_course_access_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_access
    ADD CONSTRAINT user_course_access_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON DELETE CASCADE;


--
-- Name: user_course_access user_course_access_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_access
    ADD CONSTRAINT user_course_access_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: user_course_progress user_course_progress_course_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_progress
    ADD CONSTRAINT user_course_progress_course_id_fkey FOREIGN KEY (course_id) REFERENCES public.courses(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_course_progress user_course_progress_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_course_progress
    ADD CONSTRAINT user_course_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_lesson_progress user_lesson_progress_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_lesson_progress
    ADD CONSTRAINT user_lesson_progress_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.lessons(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_lesson_progress user_lesson_progress_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_lesson_progress
    ADD CONSTRAINT user_lesson_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_module_progress user_module_progress_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_module_progress
    ADD CONSTRAINT user_module_progress_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.modules(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_module_progress user_module_progress_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_module_progress
    ADD CONSTRAINT user_module_progress_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_quiz_attempts user_quiz_attempts_quiz_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_quiz_attempts
    ADD CONSTRAINT user_quiz_attempts_quiz_id_fkey FOREIGN KEY (quiz_id) REFERENCES public.quizzes(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_quiz_attempts user_quiz_attempts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_quiz_attempts
    ADD CONSTRAINT user_quiz_attempts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: user_roles user_roles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: avnadmin
--

ALTER TABLE ONLY public.user_roles
    ADD CONSTRAINT user_roles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: avnadmin
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

