import { describe, expect, it } from "vitest";
import { checkSystemCompatibility } from "../../src/compatibility";
import { armorReduction, flakAtk, programKey } from "../../src/domain/net-rules";

describe("checkSystemCompatibility", () => {
  it("aceita o sistema e as versões homologadas (v14 pt-BR 1.0.x e base v0.92.4)", () => {
    expect(checkSystemCompatibility({ id: "cyberpunk-red-core", version: "1.0.4" })).toEqual({
      status: "supported",
    });
    expect(checkSystemCompatibility({ id: "cyberpunk-red-core", version: "v0.92.4" })).toEqual({
      status: "supported",
    });
  });

  it("sinaliza versão do sistema não testada sem bloquear", () => {
    expect(checkSystemCompatibility({ id: "cyberpunk-red-core", version: "v0.93.0" })).toEqual({
      status: "untested-version",
      tested: "1.0.4",
      found: "v0.93.0",
    });
  });

  it("rejeita outro sistema", () => {
    expect(checkSystemCompatibility({ id: "dnd5e", version: "4.0.0" })).toEqual({
      status: "wrong-system",
      found: "dnd5e",
    });
  });
});

describe("pt-BR program name aliases", () => {
  it("normaliza nomes em Português (Brasil) para as regras automáticas de programas", () => {
    expect(programKey("Armadura")).toBe("armor");
    expect(programKey("Colete à Prova de Balas")).toBe("flak");
    expect(programKey("Escudo")).toBe("shield");
    expect(programKey("Supercola")).toBe("superglue");
    expect(
      armorReduction([{ itemId: "1", programClass: "defender", rezzed: true, name: "Armadura" }]),
    ).toBe(4);
    expect(
      flakAtk(
        [{ itemId: "2", programClass: "defender", rezzed: true, name: "Colete à Prova de Balas" }],
        { itemId: "3", programClass: "antiprogramattacker", rezzed: false, atk: 4, name: "Espada" },
      ),
    ).toBe(4);
  });
});
