/* RAIZ PATRIMÔNIO — cadastro-teste.js
   VERSÃO: v1.0.0 · 2026-12-30 · demanda 66aff76c, sessão 20261230-2240-site-cadastro
   Usado pelas quatro páginas com teste grátis (principal, Amigos, Família e Premium).
   O cadastro tem duas partes: criar o login e criar a empresa. Quando a segunda falhava, a pessoa ficava presa:
   ao tentar de novo, a página dizia que o e-mail já tinha conta. Aqui, com a mesma senha, o cadastro continua. */
(function () {
  function jaExiste(e) { return !!e && (e.code === 'user_already_exists' || String(e.message || '').indexOf('already registered') >= 0); }

  // Devolve { session }. Só entra num login que já existe se a senha digitada for a dele.
  async function entrar(db, email, senha) {
    var r = await db.auth.signUp({ email: email, password: senha });
    if (!r.error) return { session: (r.data && r.data.session) || null };
    if (!jaExiste(r.error)) throw r.error;
    var s = await db.auth.signInWithPassword({ email: email, password: senha });
    if (s.error || !s.data || !s.data.session) throw r.error;
    return { session: s.data.session };
  }

  // Texto curto do motivo, para o registro. Sem e-mail, número nem o que estiver entre aspas: nada que identifique alguém.
  function motivo(etapa, err) {
    var t = String((err && err.message) || 'sem mensagem').replace(/\S+@\S+/g, '').replace(/["“'][^"”']*["”']/g, '').replace(/\d+/g, '').replace(/[:\s]+/g, ' ').trim();
    return etapa + ':' + (t || 'sem mensagem').slice(0, 80);
  }

  window.RaizCadastro = { entrar: entrar, motivo: motivo };
})();
