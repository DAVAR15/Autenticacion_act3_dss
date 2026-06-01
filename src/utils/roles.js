const ROLES = Object.freeze({
  ADMINISTRADOR: 'administrador',
  DOCENTE: 'docente'
});

const rolesPermitidos = Object.values(ROLES);

module.exports = {
  ROLES,
  rolesPermitidos
};
