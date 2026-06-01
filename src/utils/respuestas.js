function excluirPassword(usuario) {
  if (!usuario) {
    return null;
  }

  const { password, ...usuarioSinPassword } = usuario;
  if (usuarioSinPassword.rol) {
    usuarioSinPassword.rol = String(usuarioSinPassword.rol).toLowerCase();
  }
  return usuarioSinPassword;
}

function excluirPasswords(usuarios) {
  return usuarios.map(excluirPassword);
}

module.exports = {
  excluirPassword,
  excluirPasswords
};
