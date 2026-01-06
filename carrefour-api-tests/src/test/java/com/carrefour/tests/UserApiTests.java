package com.carrefour.tests;

import io.qameta.allure.Description;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import org.junit.jupiter.api.*;

import java.util.HashMap;
import java.util.Map;

import static org.hamcrest.MatcherAssert.assertThat;
import static org.hamcrest.Matchers.*;

/**
 * Casos de teste para validar os principais fluxos da API de usuários.
 * <p>
 * Estes testes garantem que todas as operações básicas (CRUD) sejam cobertas e
 * verifiquem não apenas o código de resposta HTTP, mas também alguns atributos
 * de retorno, quando aplicável. A ordem de execução é garantida para que
 * possamos reutilizar o ID do usuário criado nos testes subsequentes.
 */
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
public class UserApiTests extends BaseTest {
    private static String userId;

    @Test
    @Order(1)
    @Description("Verificar se a listagem de usuários (GET /users) retorna sucesso")
    public void deveListarUsuarios() {
        authSpec()
                .when()
                .get("/users")
                .then()
                .statusCode(200)
                .body("size()", greaterThanOrEqualTo(0));
    }

    @Test
    @Order(2)
    @Description("Criar um novo usuário (POST /users) e validar o retorno de ID")
    public void deveCriarUsuario() {
        Map<String, Object> usuario = new HashMap<>();
        usuario.put("nome", "Usuário Teste");
        usuario.put("email", "usuario" + System.currentTimeMillis() + "@exemplo.com");
        usuario.put("password", "123456");
        // algumas APIs esperam 'administrador' como string "true" ou "false"
        usuario.put("administrador", "true");

        Response response = authSpec()
                .contentType(ContentType.JSON)
                .body(usuario)
                .when()
                .post("/users")
                .then()
                .statusCode(anyOf(is(201), is(200)))
                .extract();

        // Extrai o ID do usuário criado (adaptar conforme estrutura da API)
        userId = response.jsonPath().getString("_id");
        assertThat("ID do usuário não deve ser nulo", userId, notNullValue());
    }

    @Test
    @Order(3)
    @Description("Consultar usuário pelo ID (GET /users/{id}) e validar os dados retornados")
    public void deveConsultarUsuarioPeloId() {
        Assumptions.assumeTrue(userId != null && !userId.isEmpty(), "Usuário não criado");
        authSpec()
                .pathParam("id", userId)
                .when()
                .get("/users/{id}")
                .then()
                .statusCode(200)
                .body("_id", equalTo(userId));
    }

    @Test
    @Order(4)
    @Description("Atualizar usuário (PUT /users/{id}) e validar mensagem de sucesso")
    public void deveAtualizarUsuario() {
        Assumptions.assumeTrue(userId != null && !userId.isEmpty(), "Usuário não criado");
        Map<String, Object> atualizacao = new HashMap<>();
        atualizacao.put("nome", "Usuário Atualizado");
        atualizacao.put("email", "usuario_atualizado" + System.currentTimeMillis() + "@exemplo.com");
        atualizacao.put("password", "654321");
        atualizacao.put("administrador", "true");

        authSpec()
                .pathParam("id", userId)
                .contentType(ContentType.JSON)
                .body(atualizacao)
                .when()
                .put("/users/{id}")
                .then()
                .statusCode(anyOf(is(200), is(201)))
                .body("message", not(isEmptyOrNullString()));
    }

    @Test
    @Order(5)
    @Description("Excluir usuário (DELETE /users/{id}) e validar código de retorno")
    public void deveExcluirUsuario() {
        Assumptions.assumeTrue(userId != null && !userId.isEmpty(), "Usuário não criado");
        authSpec()
                .pathParam("id", userId)
                .when()
                .delete("/users/{id}")
                .then()
                .statusCode(anyOf(is(200), is(204), is(202)));
    }
}