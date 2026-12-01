--  users table

create table users {
       id serial primary key,
       name varchar(200) not null,
       email varchar(200) unique not null,
       password text not null,
      role varchar(20) DEFAULT 'attendee',
      created_at timestamptz default now(),
       updated_at TIMESTAMPTZ DEFAULT NOW()

}