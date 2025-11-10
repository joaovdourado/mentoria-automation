// ----------------- TESTES API SWAPI -----------------


describe("SWAPI filmes", () => {
  it("Filme 10 deve retornar 404", () => {
    cy.request({
      url: "https://swapi.dev/api/films/10",
      failOnStatusCode: false
    }).then((resp) => {
      expect(resp.status).to.eq(404);
      expect(resp.body.detail).to.eq("Not found");
    });
  });
});

it("Filme 2 deve existir e retornar JSON", () => {
  cy.request("https://swapi.dev/api/films/2").then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.headers["content-type"]).to.contains("application/json");
  });
});

it("Validar nome do filme Episode II", () => {
  cy.request("https://swapi.dev/api/films/2").then((resp) => {
    expect(resp.body.title).to.eq("The Empire Strikes Back");
  });
});

it("Validar ID do episódio", () => {
  cy.request("https://swapi.dev/api/films/2").then((resp) => {
    expect(resp.body.episode_id).to.be.a("number");
    expect(resp.body.episode_id).to.eq(5);
  });
});

it("Validar formato de data", () => {
  cy.request("https://swapi.dev/api/films/2").then((resp) => {
    const date = resp.body.release_date
    expect(date).to.match(/^\d{4}-\d{2}-\d{2}$/)
  });
});

it("Validar altura, peso e 1 filme do C-3PO", () => {
  cy.request("https://swapi.dev/api/people/2").then((resp) => {
    expect(resp.body.name).to.eq("C-3PO");
    expect(resp.body.height).to.match(/^\d+$/);
    expect(resp.body.mass).to.match(/^\d+$/);
    expect(resp.body.films.length).to.be.greaterThan(0);
  });
});