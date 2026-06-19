import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
});

export default keycloak;

/*
http://localhost:8080/realms/my-app/protocol/openid-connect/auth
  ?client_id=react-client
  &redirect_uri=http://localhost:5173/
  &state=e6118d09-bc36-4fc6-bb21-ce1dcce0b094
  &response_mode=fragment
  &response_type=code
  &scope=openid
  &nonce=a4f91d8e-9d21-4b13-ac0f-561bcf70471b
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWBuGJSstw-cM
  &code_challenge_method=S256

*/
