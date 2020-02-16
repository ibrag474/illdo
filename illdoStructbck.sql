--
-- PostgreSQL database dump
--

-- Dumped from database version 11.6 (Ubuntu 11.6-1.pgdg18.04+1)
-- Dumped by pg_dump version 11.6 (Ubuntu 11.6-1.pgdg18.04+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_with_oids = false;

--
-- Name: auth; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.auth (
    userid integer NOT NULL,
    password character varying(64)
);


ALTER TABLE public.auth OWNER TO ibragim;

--
-- Name: doer_tags; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.doer_tags (
    doerid integer NOT NULL,
    tag character varying(30) NOT NULL
);


ALTER TABLE public.doer_tags OWNER TO ibragim;

--
-- Name: doers; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.doers (
    userid integer NOT NULL,
    outline character varying(80) NOT NULL,
    loc_lat double precision NOT NULL,
    loc_lon double precision NOT NULL,
    email character varying(320) NOT NULL,
    web character varying(100),
    phone character varying(20),
    description character varying(2000),
    active integer DEFAULT 0 NOT NULL,
    city character varying(50),
    country character varying(50) DEFAULT 'Pointlessan'::character varying NOT NULL
);


ALTER TABLE public.doers OWNER TO ibragim;

--
-- Name: job_accepts; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.job_accepts (
    acceptantid integer NOT NULL,
    jobid integer NOT NULL,
    note character varying(300),
    date timestamp with time zone
);


ALTER TABLE public.job_accepts OWNER TO ibragim;

--
-- Name: job_tags; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.job_tags (
    jobid integer NOT NULL,
    tag character varying(30) NOT NULL
);


ALTER TABLE public.job_tags OWNER TO ibragim;

--
-- Name: jobs; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.jobs (
    jobid integer NOT NULL,
    submitter integer NOT NULL,
    title character varying(80) NOT NULL,
    description character varying(1000) NOT NULL,
    wageincents integer,
    currency character varying(5),
    country character varying(50),
    city character varying(50),
    accepted boolean DEFAULT false NOT NULL,
    acceptedby integer
);


ALTER TABLE public.jobs OWNER TO ibragim;

--
-- Name: jobs_jobid_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.jobs_jobid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.jobs_jobid_seq OWNER TO ibragim;

--
-- Name: jobs_jobid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: ibragim
--

ALTER SEQUENCE public.jobs_jobid_seq OWNED BY public.jobs.jobid;


--
-- Name: notification_type; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.notification_type (
    id integer NOT NULL,
    description character varying(100) NOT NULL
);


ALTER TABLE public.notification_type OWNER TO ibragim;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.notifications (
    recipientid integer NOT NULL,
    senderid integer NOT NULL,
    date timestamp with time zone NOT NULL,
    type integer,
    itemid integer
);


ALTER TABLE public.notifications OWNER TO ibragim;

--
-- Name: review_tags; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.review_tags (
    reviewid integer NOT NULL,
    tag character varying(30) NOT NULL
);


ALTER TABLE public.review_tags OWNER TO ibragim;

--
-- Name: users; Type: TABLE; Schema: public; Owner: ibragim
--

CREATE TABLE public.users (
    userid integer NOT NULL,
    name character varying(50) NOT NULL,
    surname character varying(50) NOT NULL,
    web character varying(100),
    phone character varying(20),
    email character varying(320) NOT NULL
);


ALTER TABLE public.users OWNER TO ibragim;

--
-- Name: users_userid_seq; Type: SEQUENCE; Schema: public; Owner: ibragim
--

CREATE SEQUENCE public.users_userid_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.users_userid_seq OWNER TO ibragim;

--
-- Name: users_userid_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: ibragim
--

ALTER SEQUENCE public.users_userid_seq OWNED BY public.users.userid;


--
-- Name: jobs jobid; Type: DEFAULT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.jobs ALTER COLUMN jobid SET DEFAULT nextval('public.jobs_jobid_seq'::regclass);


--
-- Name: users userid; Type: DEFAULT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.users ALTER COLUMN userid SET DEFAULT nextval('public.users_userid_seq'::regclass);


--
-- Name: auth auth_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.auth
    ADD CONSTRAINT auth_pkey PRIMARY KEY (userid);


--
-- Name: doers doers_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.doers
    ADD CONSTRAINT doers_pkey PRIMARY KEY (userid);


--
-- Name: review_tags review_tags_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.review_tags
    ADD CONSTRAINT review_tags_pkey PRIMARY KEY (reviewid);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: ibragim
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (userid);


--
-- PostgreSQL database dump complete
--

