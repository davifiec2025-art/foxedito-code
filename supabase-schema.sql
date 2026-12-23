-- Supabase: esquema para o formulário de contato do FoxEditor
-- Execute isso no SQL Editor do seu projeto Supabase (supabase.com → seu projeto → SQL Editor)

-- Tabela que armazena as mensagens de orçamento enviadas pelo site
create table if not exists contato_mensagens (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null,
  mensagem text not null,
  created_at timestamptz default now() not null
);

-- Habilita RLS (Row Level Security) na tabela
alter table contato_mensagens enable row level security;

-- Política: permite INSERT anônimo (qualquer visitante do site pode enviar uma mensagem)
create policy "Permitir envio de contato anônimo"
  on contato_mensagens
  for insert
  to anon
  with check (true);

-- Política: permite leitura apenas para o role autenticado (você, pelo painel Supabase)
create policy "Permitir leitura apenas autenticado"
  on contato_mensagens
  for select
  to authenticated
  using (true);

-- Comentários para documentação
comment on table contato_mensagens is 'Mensagens do formulário de orçamento do site FoxEditor';
comment on column contato_mensagens.nome is 'Nome do remetente';
comment on column contato_mensagens.email is 'E-mail do remetente';
comment on column contato_mensagens.mensagem is 'Mensagem / briefing do vídeo';
comment on column contato_mensagens.created_at is 'Data e hora do envio';
