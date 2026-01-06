package com.carrefour.tests;

import io.restassured.RestAssured;
import io.restassured.specification.RequestSpecification;
import org.junit.jupiter.api.BeforeAll;

/**
 * BaseTest configura a URL base e auxilia na obtenção de token de autenticação.
 *
 * A URL base pode ser definida através das propriedades de sistema
 * (-DbaseUrl=https://api.exemplo.com) ou variável de ambiente BASE_URL.
 * Credenciais de login opcionais podem ser informadas via propriedades (email, password)
 * ou variáveis de ambiente (API_EMAIL, API_PASSWORD). Caso nenhuma credencial seja fornecida
 * e a API não exija autenticação, TOKEN permanecerá null e as requisições serão feitas sem cabeçalho.
 */
public abstract class BaseTest {

    /**
     * URL base da API. Padrão: https://serverest.dev
     */
    protected static final String BASE_URL = System.getProperty(
            "baseUrl",
            System.getenv().getOrDefault("BASE_URL", "https://serverest.dev"));

    /**
     * Token de autenticação obtido em tempo de execução. Pode ser null quando a API
     * não exige autenticação.
     */
    protected static String TOKEN;

    @BeforeAll
    public static void setUp() {
        RestAssured.baseURI = BASE_URL;
        // Tenta obter token somente se email e password forem fornecidos
        String email = System.getProperty("email", System.getenv("API_EMAIL"));
        String password = System.getProperty("password", System.getenv("API_PASSWORD"));
        if (email != null && password != null) {
            TOKEN = obtainToken(email, password);
        }
    }

    /**
     * Realiza login na API para obter o token JWT. Ajuste o endpoint
     * conforme a especificação da sua API. O Serverest expõe um endpoint
     * POST /login que retorna um campo "authorization" com o token.
     *
     * @param email    E‑mail de usuário válido
     * @param password Senha do usuário
     * @return Token JWT fornecido pela API ou null se não for possível obter
     */
    protected static String obtainToken(String email, String password) {
        try {
            return RestAssured.given()
                    .contentType("application/json")
                    .body(String.format("{\"email\":\"%s\",\"password\":\"%s\"}", email, password))
                    .post("/login")
                    .then()
                    .statusCode(200)
                    .extract()
                    .path("authorization");
        } catch (Exception e) {
            // Se não conseguir obter token, loga a exceção e retorna null
            System.err.println("Não foi possível obter o token de autenticação: " + e.getMessage());
            return null;
        }
    }

    /**
     * Cria uma especificação pronta com o cabeçalho Authorization quando o TOKEN estiver definido.
     * Caso contrário, retorna uma RequestSpecification sem cabeçalhos adicionais.
     *
     * @return RequestSpecification a ser usada nas requisições
     */
    protected RequestSpecification authSpec() {
        if (TOKEN != null && !TOKEN.isBlank()) {
            return RestAssured.given().header("Authorization", TOKEN.startsWith("Bearer") ? TOKEN : "Bearer " + TOKEN);
        }
        return RestAssured.given();
    }
}