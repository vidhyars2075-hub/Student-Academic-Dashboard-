
-- CAMPUSLY STUDENT ACADEMIC DASHBOARD
-- Supabase database structure

-- 1. Student Profiles
create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    full_name text not null,
    register_number text unique,
    department text,
    year integer,
    created_at timestamptz default now()
);

-- 2. Courses
create table if not exists public.courses (
    id bigint generated always as identity primary key,
    course_name text not null,
    course_code text unique not null,
    department text,
    credits integer default 3
);

-- 3. Student Attendance
create table if not exists public.attendance (
    id bigint generated always as identity primary key,
    student_id uuid not null references auth.users(id) on delete cascade,
    course_id bigint references public.courses(id),
    attendance_date date not null,
    status text check (status in ('Present', 'Absent', 'OD')),
    created_at timestamptz default now()
);

-- 4. Assignments
create table if not exists public.assignments (
    id bigint generated always as identity primary key,
    student_id uuid not null references auth.users(id) on delete cascade,
    title text not null,
    subject text,
    due_date date,
    status text default 'Pending'
        check (status in ('Pending', 'Completed')),
    created_at timestamptz default now()
);

-- 5. Announcements
create table if not exists public.announcements (
    id bigint generated always as identity primary key,
    title text not null,
    message text not null,
    created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.attendance enable row level security;
alter table public.assignments enable row level security;
alter table public.announcements enable row level security;

-- Students can view and update their own profiles
create policy "Students view own profile"
on public.profiles
for select
to authenticated
using (auth.uid() = id);

create policy "Students update own profile"
on public.profiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

-- Authenticated students can view courses
create policy "Students view courses"
on public.courses
for select
to authenticated
using (true);

-- Students can view their own attendance
create policy "Students view own attendance"
on public.attendance
for select
to authenticated
using (auth.uid() = student_id);

-- Students can view and manage their own assignments
create policy "Students view own assignments"
on public.assignments
for select
to authenticated
using (auth.uid() = student_id);

create policy "Students create own assignments"
on public.assignments
for insert
to authenticated
with check (auth.uid() = student_id);

create policy "Students update own assignments"
on public.assignments
for update
to authenticated
using (auth.uid() = student_id)
with check (auth.uid() = student_id);

create policy "Students delete own assignments"
on public.assignments
for delete
to authenticated
using (auth.uid() = student_id);

-- Authenticated users can read announcements
create policy "Students view announcements"
on public.announcements
for select
to authenticated
using (true);
