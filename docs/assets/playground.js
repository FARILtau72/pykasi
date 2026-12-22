(() => {
  "use strict";

  const templates = {
    hello: [
      "# Kenalan dulu, bre.",
      'omongan asal gas "Bekasi";',
      'bacot "Woy, " tambah asal tambah "!";',
    ].join("\n"),
    condition: [
      "# Danta atau kagadanta?",
      "danta paham gas Kagadanta;",
      "",
      "kalo paham {",
      '    bacot "Gas lanjut!";',
      "} kaga {",
      '    bacot "Tanya dulu, bre.";',
      "}",
    ].join("\n"),
    loop: [
      "# Patungan tiga kali.",
      "duit putaran gas 1;",
      "duit total gas 0;",
      "",
      "puterin putaran <= 3 {",
      "    total gas total tambah 5000;",
      "    putaran gas putaran tambah 1;",
      "}",
      "",
      'bacot "Total patungan:";',
      "bacot total;",
    ].join("\n"),
    function: [
      "# Fungsi juga bisa, bre.",
      "fungsi tambah(a, b) {",
      "    balikin a tambah b;",
      "}",
      "",
      "duit hasil gas tambah(10, 5);",
      "bacot hasil;",
      "bacot 2 tambah 3 kali 4;",
    ].join("\n"),
    kuliner: [
      "# Warung Kuliner Khas Bekasi",
      'omongan pembeli gas "Raka";',
      "duit uang_saku gas 50000;",
      "",
      "menu gas {",
      '    "Gabus Pucung": 28000,',
      '    "Bir Pletok": 10000,',
      '    "Kue Rangi": 8000',
      "};",
      "",
      "duit total gas menu[\"Gabus Pucung\"] tambah menu[\"Bir Pletok\"] tambah menu[\"Kue Rangi\"];",
      'bilang "=== WARUNG BEKASI ===";',
      'bilang "Pembeli: " tambah pembeli;',
      'bilang "Total belanja: Rp" tambah bentuk(total);',
      "",
      "kalo uang_saku >= total {",
      "    duit kembalian gas uang_saku kurang total;",
      '    bilang "Danta! Kembalian: Rp" tambah bentuk(kembalian);',
      "} kaga {",
      '    bilang "Uang kurang, patungan dulu bre!";',
      "}",
    ].join("\n"),
    pantun: [
      "# Pantun Otomatis Anak Bekasi",
      "sampiran gas [",
      '    "Ke Kalimalang beli kue rangi,",',
      '    "Jalan pagi ke alun-alun Bekasi,",',
      '    "Minum hangatnya si bir pletok,"',
      "];",
      "isi gas [",
      '    "Ayo belajar coding sejak dini!",',
      '    "Biar budaya tetap lestari!",',
      '    "Logika jalan, masa depan mantok!"',
      "];",
      "",
      "fungsi buat_pantun(a, b) {",
      '    balikin a tambah " -> " tambah b;',
      "}",
      "",
      "duit i gas 0;",
      "duit jml gas panjang(sampiran);",
      'ucap "=== PANTUN BEKASI ===";',
      "puterin i < jml {",
      "    ucap buat_pantun(sampiran[i], isi[i]);",
      "    i gas i tambah 1;",
      "}",
    ].join("\n"),
    rute: [
      "# Info Rute dari Kalimalang",
      "fungsi cek_rute(tujuan) {",
      '    kalo tujuan == "Tambun" {',
      '        balikin "Lewat Kalimalang ke timur, sekitar 30 menit.";',
      "    } kaga {",
      '        kalo tujuan == "Pondok Gede" {',
      '            balikin "Lewat barat arah Jatiwaringin, sekitar 25 menit.";',
      "        } kaga {",
      '            balikin "Menuju utara ke Candi Jiwa Batujaya!";',
      "        }",
      "    }",
      "}",
      "",
      'bilang "=== INFO RUTE BEKASI ===";',
      'bilang "Tambun: " tambah cek_rute("Tambun");',
      'bilang "Batujaya: " tambah cek_rute("Batujaya");',
    ].join("\n"),
    kuis: [
      "# Kuis Sejarah Bekasi",
      "fungsi cek_jawaban(soal, jawaban, kunci) {",
      '    bilang "Soal: " tambah soal;',
      "    kalo jawaban == kunci {",
      '        bilang "  -> Danta! Benar.";',
      "        balikin 1;",
      "    } kaga {",
      '        bilang "  -> Kagadanta! Kunci: " tambah kunci;',
      "        balikin 0;",
      "    }",
      "}",
      "",
      "duit skor gas 0;",
      'skor gas skor tambah cek_jawaban("Julukan Bekasi?", "Kota Patriot", "Kota Patriot");',
      'skor gas skor tambah cek_jawaban("Ikan kuah hitam khas Bekasi?", "Gabus Pucung", "Gabus Pucung");',
      'skor gas skor tambah cek_jawaban("Letak Candi Jiwa?", "Tambun", "Batujaya");',
      'bilang "Skor akhir: " tambah bentuk(skor) tambah " / 3";',
    ].join("\n"),
  };

  const missions = [
    {
      id: "level1",
      level: "Level 1",
      title: "Sapa Bekasi",
      desc: "Tampilkan sapaan yang ada kata 'Bekasi' pakai bacot, bilang, atau ucap.",
      starter: [
        "# Misi Level 1: Sapa Bekasi!",
        "# Gunakan bacot, bilang, atau ucap.",
        'bilang "Halo dari ...!";',
      ].join("\n"),
      check: (code, output) =>
        /\b(bacot|bilang|ucap|spill)\b/i.test(code) && /bekasi/i.test(output),
      tip: 'Contoh: bilang "Halo dari Bekasi!";',
    },
    {
      id: "level2",
      level: "Level 2",
      title: "Hitung Patungan",
      desc: "Buat variabel duit lalu pakai tambah atau kurang sampai menghasilkan angka 15000.",
      starter: [
        "# Misi Level 2: Hitung Patungan!",
        "# Ganti angkanya supaya totalnya 15000.",
        "duit jajan_1 gas 10000;",
        "duit jajan_2 gas 2000;",
        "duit total gas jajan_1 tambah jajan_2;",
        "bilang total;",
      ].join("\n"),
      check: (code, output) =>
        /\bduit\b/.test(code) && /\b(tambah|kurang|\+|-)\b/.test(code) && output.includes("15000"),
      tip: "Ubah jajan_2 jadi 5000 lalu jalankan lagi.",
    },
    {
      id: "level3",
      level: "Level 3",
      title: "Danta atau Kagadanta",
      desc: "Pakai kondisi kalo / kaga dengan danta untuk menampilkan pesan 'Lanjut belajar!'.",
      starter: [
        "# Misi Level 3: Logika Boolean!",
        "danta siap gas kagadanta;",
        "kalo siap {",
        '    bilang "Lanjut belajar!";',
        "} kaga {",
        '    bilang "Belum siap nih.";',
        "}",
      ].join("\n"),
      check: (code, output) =>
        /\bkalo\b/.test(code) && /\bdanta\b/i.test(code) && /lanjut belajar/i.test(output),
      tip: "Ubah nilai variabel siap menjadi danta.",
    },
    {
      id: "level4",
      level: "Level 4",
      title: "Puterin 3 Kali",
      desc: "Gunakan perulangan puterin untuk mencetak minimal 3 baris output.",
      starter: [
        "# Misi Level 4: Perulangan!",
        "duit hitung gas 1;",
        "puterin hitung <= 2 {",
        '    ucap "Putaran ke-" tambah bentuk(hitung);',
        "    hitung gas hitung tambah 1;",
        "}",
      ].join("\n"),
      check: (code, output) =>
        /\bputerin\b/.test(code) && output.trim().split("\n").filter(Boolean).length >= 3,
      tip: "Ubah batas puterin hitung <= 2 menjadi <= 3.",
    },
    {
      id: "level5",
      level: "Level 5",
      title: "Racik Fungsi",
      desc: "Bikin fungsi yang memakai balikin, lalu panggil fungsinya sampai keluar angka 20.",
      starter: [
        "# Misi Level 5: Bikin Fungsi Sendiri!",
        "fungsi kali_dua(angka) {",
        "    balikin angka kali 2;",
        "}",
        "bilang kali_dua(5);",
      ].join("\n"),
      check: (code, output) =>
        /\bfungsi\b/.test(code) && /\bbalikin\b/.test(code) && output.includes("20"),
      tip: "Panggil kali_dua(10) agar hasilnya 20.",
    },
  ];

  const keywords = {
    bacot: "PRINT",
    spill: "PRINT",
    bilang: "PRINT",
    ucap: "PRINT",
    gas: "GAS",
    kalo: "IF",
    kaga: "ELSE",
    kalo_kaga: "ELSE",
    puterin: "WHILE",
    fungsi: "FUNCTION",
    balikin: "RETURN",
    terus: "CONTINUE",
    berhenti: "BREAK",
    duit: "TYPE_NUMBER",
    omongan: "TYPE_STRING",
    danta: "TRUE",
    kagadanta: "FALSE",
    valid: "TRUE",
    hoax: "FALSE",
    tambah: "PLUS",
    kurang: "MINUS",
    kali: "STAR",
    bagi: "SLASH",
    sisa: "MOD",
    pangkat: "POWER",
  };

  class Lexer {
    constructor(source) {
      this.source = source;
      this.position = 0;
    }
    tokenize() {
      const tokens = [];
      while (this.position < this.source.length) {
        const char = this.source[this.position];
        if (/\s/.test(char)) {
          this.position += 1;
          continue;
        }
        if (char === "#") {
          while (this.position < this.source.length && this.source[this.position] !== "\n") {
            this.position += 1;
          }
          continue;
        }
        if (char === '"' || char === "'") {
          tokens.push(this.string(char));
          continue;
        }
        if (/\d/.test(char)) {
          tokens.push(this.number());
          continue;
        }
        if (/[A-Za-z_]/.test(char)) {
          tokens.push(this.word());
          continue;
        }
        const pair = this.source.slice(this.position, this.position + 2);
        if (["==", "!=", "<=", ">="].includes(pair)) {
          tokens.push({ type: pair, value: pair });
          this.position += 2;
          continue;
        }
        if ("+-*/%(){}[],:;<>=".includes(char)) {
          tokens.push({ type: char, value: char });
          this.position += 1;
          continue;
        }
        throw new Error(`Karakter '${char}' kaga dikenalin.`);
      }
      tokens.push({ type: "EOF", value: "" });
      return tokens;
    }
    string(quote) {
      let value = "";
      this.position += 1;
      while (this.position < this.source.length && this.source[this.position] !== quote) {
        if (this.source[this.position] === "\\" && this.position + 1 < this.source.length) {
          this.position += 1;
        }
        value += this.source[this.position++];
      }
      if (this.source[this.position] !== quote) throw new Error("String belum ditutup, bre.");
      this.position += 1;
      return { type: "STRING", value };
    }
    number() {
      const start = this.position;
      while (/[\d.]/.test(this.source[this.position] || "")) this.position += 1;
      return { type: "NUMBER", value: Number(this.source.slice(start, this.position)) };
    }
    word() {
      const start = this.position;
      while (/[A-Za-z0-9_]/.test(this.source[this.position] || "")) this.position += 1;
      const value = this.source.slice(start, this.position);
      return { type: keywords[value.toLowerCase()] || "NAME", value };
    }
  }

  class Parser {
    constructor(tokens) {
      this.tokens = tokens;
      this.position = 0;
    }
    current() {
      return this.tokens[this.position];
    }
    peek() {
      return this.tokens[this.position + 1] || { type: "EOF" };
    }
    match(...types) {
      if (types.includes(this.current().type)) return this.tokens[this.position++];
      return null;
    }
    expect(type, message) {
      const token = this.match(type);
      if (!token) {
        throw new Error(message || `Nunggu '${type}', ketemunya '${this.current().value || "akhir kode"}'.`);
      }
      return token;
    }
    name(message) {
      const token = this.current();
      if (["NAME", "PLUS", "MINUS", "STAR", "SLASH", "MOD", "POWER"].includes(token.type)) {
        this.position += 1;
        return token.value;
      }
      throw new Error(message || "Nama variabelnya mana, bre?");
    }
    program(stop = "EOF") {
      const body = [];
      while (this.current().type !== stop && this.current().type !== "EOF") {
        body.push(this.statement());
      }
      if (stop !== "EOF") this.expect(stop, "Kurung kurawal penutupnya mana?");
      return body;
    }
    block() {
      this.expect("{", "Blok kode harus dibuka pakai '{'.");
      return this.program("}");
    }
    end() {
      this.match(";");
    }
    statement() {
      const token = this.current();
      if (token.type === "PRINT") {
        this.position += 1;
        const expression = this.expression();
        this.end();
        return { kind: "print", expression };
      }
      if (token.type === "IF") {
        this.position += 1;
        const test = this.expression();
        const yes = this.block();
        let no = [];
        if (this.match("ELSE")) no = this.block();
        return { kind: "if", test, yes, no };
      }
      if (token.type === "WHILE") {
        this.position += 1;
        return { kind: "while", test: this.expression(), body: this.block() };
      }
      if (token.type === "FUNCTION") {
        this.position += 1;
        const name = this.name();
        this.expect("(");
        const params = [];
        if (this.current().type !== ")") {
          do {
            params.push(this.name());
          } while (this.match(","));
        }
        this.expect(")");
        return { kind: "function", name, params, body: this.block() };
      }
      if (token.type === "RETURN") {
        this.position += 1;
        const expression = this.expression();
        this.end();
        return { kind: "return", expression };
      }
      if (token.type === "BREAK" || token.type === "CONTINUE") {
        this.position += 1;
        this.end();
        return { kind: token.type.toLowerCase() };
      }
      const typed =
        token.type === "TYPE_NUMBER" ||
        token.type === "TYPE_STRING" ||
        (token.type === "TRUE" && this.peek().type === "NAME");
      if (typed) {
        this.position += 1;
        const name = this.name();
        this.expect("GAS", "Deklarasi pake 'gas', contoh: duit umur gas 16;");
        const expression = this.expression();
        this.end();
        return { kind: "assign", name, expression };
      }
      const name = this.name();
      this.expect("GAS", "Buat ngisi variabel pake 'gas'.");
      const expression = this.expression();
      this.end();
      return { kind: "assign", name, expression };
    }
    expression(min = 0) {
      let left = this.prefix();
      const precedence = {
        "==": 1,
        "!=": 1,
        "<": 2,
        ">": 2,
        "<=": 2,
        ">=": 2,
        PLUS: 3,
        MINUS: 3,
        "+": 3,
        "-": 3,
        STAR: 4,
        SLASH: 4,
        MOD: 4,
        "*": 4,
        "/": 4,
        "%": 4,
        POWER: 5,
      };
      while (true) {
        const type = this.current().type;
        const power = precedence[type] || 0;
        if (power <= min) break;
        this.position += 1;
        left = {
          kind: "binary",
          operator: type,
          left,
          right: this.expression(type === "POWER" ? power - 1 : power),
        };
      }
      return left;
    }
    prefix() {
      const token = this.current();
      this.position += 1;
      if (token.type === "NUMBER" || token.type === "STRING") return { kind: "literal", value: token.value };
      if (token.type === "TRUE") return { kind: "literal", value: true };
      if (token.type === "FALSE") return { kind: "literal", value: false };
      if (token.type === "MINUS" || token.type === "-") return { kind: "unary", value: this.expression(5) };
      if (token.type === "(") {
        const value = this.expression();
        this.expect(")");
        return value;
      }
      if (token.type === "[") {
        const values = [];
        if (this.current().type !== "]") {
          do {
            values.push(this.expression());
          } while (this.match(","));
        }
        this.expect("]");
        return { kind: "list", values };
      }
      if (token.type === "{") {
        const pairs = [];
        if (this.current().type !== "}") {
          do {
            const key = this.expression();
            this.expect(":");
            pairs.push([key, this.expression()]);
          } while (this.match(","));
        }
        this.expect("}");
        return { kind: "dict", pairs };
      }
      if (["NAME", "PLUS", "MINUS", "STAR", "SLASH", "MOD", "POWER"].includes(token.type)) {
        let value = { kind: "name", name: token.value };
        if (this.match("(")) {
          const args = [];
          if (this.current().type !== ")") {
            do {
              args.push(this.expression());
            } while (this.match(","));
          }
          this.expect(")");
          value = { kind: "call", name: token.value, args };
        }
        while (this.match("[")) {
          const index = this.expression();
          this.expect("]", "Kurung siku penutup ']' mana?");
          value = { kind: "index", target: value, index };
        }
        return value;
      }
      throw new Error(`Ekspresi '${token.value || "ini"}' kaga valid.`);
    }
  }

  const format = (value) => {
    if (value === true) return "danta";
    if (value === false) return "kagadanta";
    if (Array.isArray(value)) return `[${value.map(format).join(", ")}]`;
    if (value && typeof value === "object") {
      return `{${Object.entries(value)
        .map(([key, item]) => `${JSON.stringify(key)}: ${format(item)}`)
        .join(", ")}}`;
    }
    return String(value);
  };

  class Runtime {
    constructor() {
      this.values = Object.create(null);
      this.functions = Object.create(null);
      this.output = [];
      this.steps = 0;
    }
    run(program) {
      this.execute(program);
      return this.output.join("\n");
    }
    execute(body) {
      for (const statement of body) {
        const signal = this.statement(statement);
        if (signal) return signal;
      }
      return null;
    }
    statement(node) {
      this.steps += 1;
      if (this.steps > 10000) throw new Error("Kodenya kelamaan muter. Cek puterin-nya, bre.");
      if (node.kind === "print") {
        this.output.push(format(this.value(node.expression)));
        return null;
      }
      if (node.kind === "assign") {
        this.values[node.name] = this.value(node.expression);
        return null;
      }
      if (node.kind === "function") {
        this.functions[node.name] = node;
        return null;
      }
      if (node.kind === "return") return { kind: "return", value: this.value(node.expression) };
      if (node.kind === "break" || node.kind === "continue") return { kind: node.kind };
      if (node.kind === "if") return this.value(node.test) ? this.execute(node.yes) : this.execute(node.no);
      if (node.kind === "while") {
        while (this.value(node.test)) {
          const signal = this.execute(node.body);
          if (signal?.kind === "break") break;
          if (signal) return signal;
        }
        return null;
      }
      throw new Error("Statement belum didukung.");
    }
    value(node) {
      if (node.kind === "literal") return node.value;
      if (node.kind === "name") {
        if (Object.hasOwn(this.values, node.name)) return this.values[node.name];
        throw new Error(`Variabel '${node.name}' belom ada. Isi dulu pakai 'gas'.`);
      }
      if (node.kind === "list") return node.values.map((item) => this.value(item));
      if (node.kind === "dict") {
        return Object.fromEntries(node.pairs.map(([key, item]) => [this.value(key), this.value(item)]));
      }
      if (node.kind === "index") {
        const target = this.value(node.target);
        const key = this.value(node.index);
        if (target == null || !(key in target)) {
          throw new Error(`Index atau kunci '${key}' kaga ketemu.`);
        }
        return target[key];
      }
      if (node.kind === "unary") return -Number(this.value(node.value));
      if (node.kind === "binary") {
        const left = this.value(node.left);
        const right = this.value(node.right);
        const operators = {
          PLUS: () => left + right,
          "+": () => left + right,
          MINUS: () => left - right,
          "-": () => left - right,
          STAR: () => left * right,
          "*": () => left * right,
          SLASH: () => left / right,
          "/": () => left / right,
          MOD: () => left % right,
          "%": () => left % right,
          POWER: () => left ** right,
          "==": () => left === right,
          "!=": () => left !== right,
          "<": () => left < right,
          ">": () => left > right,
          "<=": () => left <= right,
          ">=": () => left >= right,
        };
        return operators[node.operator]();
      }
      if (node.kind === "call") return this.call(node.name, node.args.map((item) => this.value(item)));
      throw new Error("Nilai ini kaga kebaca.");
    }
    call(name, args) {
      const builtins = {
        panjang: (x) => x.length,
        jumlah: (x) => x.reduce((a, b) => a + b, 0),
        maks: (x) => Math.max(...x),
        min: (x) => Math.min(...x),
        urutkan: (x) => [...x].sort(),
        balik: (x) => [...x].reverse(),
        rentang: (end) => Array.from({ length: Number(end) }, (_, i) => i),
        bentuk: (x) => String(x),
        hitung: (x) => Number(x),
        desimal: (x) => Number(x),
        tipe: (x) => (Array.isArray(x) ? "list" : typeof x),
      };
      if (builtins[name]) return builtins[name](...args);
      const fn = this.functions[name];
      if (!fn) throw new Error(`Fungsi '${name}' kaga ada.`);
      const previous = this.values;
      this.values = Object.create(previous);
      fn.params.forEach((param, index) => {
        this.values[param] = args[index];
      });
      const signal = this.execute(fn.body);
      this.values = previous;
      return signal?.value;
    }
  }

  // Konversi sederhana PyKasi -> Python agar mudah dipahami di seluruh Indonesia
  const exprToPython = (node) => {
    const opMap = {
      PLUS: "+",
      MINUS: "-",
      STAR: "*",
      SLASH: "/",
      MOD: "%",
      POWER: "**",
    };
    const fnMap = {
      panjang: "len",
      jumlah: "sum",
      maks: "max",
      min: "min",
      urutkan: "sorted",
      balik: "reversed",
      rentang: "range",
      bentuk: "str",
      hitung: "int",
      desimal: "float",
      tipe: "type",
    };
    if (node.kind === "literal") {
      if (typeof node.value === "string") return JSON.stringify(node.value);
      if (node.value === true) return "True";
      if (node.value === false) return "False";
      return String(node.value);
    }
    if (node.kind === "name") return node.name;
    if (node.kind === "unary") return `-${exprToPython(node.value)}`;
    if (node.kind === "list") return `[${node.values.map(exprToPython).join(", ")}]`;
    if (node.kind === "dict") {
      return `{${node.pairs.map(([k, v]) => `${exprToPython(k)}: ${exprToPython(v)}`).join(", ")}}`;
    }
    if (node.kind === "index") return `${exprToPython(node.target)}[${exprToPython(node.index)}]`;
    if (node.kind === "binary") {
      const op = opMap[node.operator] || node.operator;
      return `${exprToPython(node.left)} ${op} ${exprToPython(node.right)}`;
    }
    if (node.kind === "call") {
      const name = fnMap[node.name] || node.name;
      return `${name}(${node.args.map(exprToPython).join(", ")})`;
    }
    return "";
  };

  const blockToPython = (stmts, indent = 0) => {
    const pad = "    ".repeat(indent);
    const lines = [];
    for (const st of stmts) {
      if (st.kind === "print") {
        lines.push(`${pad}print(${exprToPython(st.expression)})`);
      } else if (st.kind === "assign") {
        lines.push(`${pad}${st.name} = ${exprToPython(st.expression)}`);
      } else if (st.kind === "return") {
        lines.push(`${pad}return ${exprToPython(st.expression)}`);
      } else if (st.kind === "break") {
        lines.push(`${pad}break`);
      } else if (st.kind === "continue") {
        lines.push(`${pad}continue`);
      } else if (st.kind === "function") {
        lines.push(`${pad}def ${st.name}(${st.params.join(", ")}):`);
        lines.push(...blockToPython(st.body, indent + 1));
      } else if (st.kind === "while") {
        lines.push(`${pad}while ${exprToPython(st.test)}:`);
        lines.push(...blockToPython(st.body, indent + 1));
      } else if (st.kind === "if") {
        lines.push(`${pad}if ${exprToPython(st.test)}:`);
        lines.push(...blockToPython(st.yes, indent + 1));
        if (st.no && st.no.length) {
          lines.push(`${pad}else:`);
          lines.push(...blockToPython(st.no, indent + 1));
        }
      }
    }
    return lines.length ? lines : [`${pad}pass`];
  };

  const toPython = (source) => {
    try {
      const ast = new Parser(new Lexer(source).tokenize()).program();
      return blockToPython(ast).join("\n");
    } catch {
      return "# Selesaikan sintaks PyKasi dulu buat lihat padanan Python-nya.";
    }
  };

  const editor = document.querySelector("#editor");
  const highlighting = document.querySelector("#highlighting-code") || document.querySelector("#highlighting");
  const output = document.querySelector("#output");
  const pythonView = document.querySelector("#python-view");
  const runButton = document.querySelector("#run-button");
  const resetButton = document.querySelector("#reset-button");
  const shareButton = document.querySelector("#share-button");
  const clearButton = document.querySelector("#clear-output");
  const runDot = document.querySelector("#run-dot");
  const runStatus = document.querySelector("#run-status");
  const runTime = document.querySelector("#run-time");
  const cursorStatus = document.querySelector("#cursor-status");
  const missionStatus = document.querySelector("#mission-status");
  const missionList = document.querySelector("#mission-list");
  const defaultSource = templates.hello;

  if (!editor || !highlighting || !output || !runButton || !resetButton || !shareButton) return;

  let activeMissionId = null;
  let completedMissions = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem("pykasi_missions") || "[]");
    if (Array.isArray(saved)) completedMissions = new Set(saved);
  } catch {
    completedMissions = new Set();
  }

  const saveMissions = () => {
    try {
      localStorage.setItem("pykasi_missions", JSON.stringify([...completedMissions]));
    } catch {
      /* ignore storage errors */
    }
  };

  const renderMissions = () => {
    if (!missionList) return;
    missionList.innerHTML = "";
    missions.forEach((m) => {
      const done = completedMissions.has(m.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mission-card${done ? " done" : ""}${activeMissionId === m.id ? " active" : ""}`;
      btn.innerHTML = `<span class="mission-badge">${done ? "✓ Selesai" : m.level}</span><strong>${m.title}</strong><span>${m.desc}</span>`;
      btn.addEventListener("click", () => {
        activeMissionId = m.id;
        editor.value = m.starter;
        highlight();
        if (missionStatus) {
          missionStatus.className = "mission-feedback";
          missionStatus.textContent = `Misi aktif: ${m.level} — ${m.title}. Petunjuk: ${m.tip}`;
        }
        renderMissions();
        run();
        editor.focus();
      });
      missionList.appendChild(btn);
    });
  };

  const setStatus = (state, message, time = "") => {
    if (runDot) runDot.className = `status-dot ${state}`;
    if (runStatus) runStatus.textContent = message;
    if (runTime) runTime.textContent = time;
  };

  const cursor = () => {
    if (!cursorStatus) return;
    const before = editor.value.slice(0, editor.selectionStart);
    const line = before.split("\n").length;
    const column = before.length - before.lastIndexOf("\n");
    cursorStatus.textContent = `Baris ${line}, kolom ${column}`;
  };

  const updatePythonView = () => {
    if (pythonView) pythonView.textContent = toPython(editor.value);
  };

  const highlight = () => {
    highlighting.textContent = editor.value || " ";
    cursor();
    updatePythonView();
  };

  const checkActiveMission = (resultText) => {
    if (!activeMissionId) return;
    const mission = missions.find((m) => m.id === activeMissionId);
    if (!mission) return;
    if (mission.check(editor.value, resultText)) {
      completedMissions.add(mission.id);
      saveMissions();
      if (missionStatus) {
        missionStatus.className = "mission-feedback success";
        missionStatus.textContent = `Danta! ${mission.level} (${mission.title}) berhasil diselesaikan!`;
      }
      renderMissions();
    } else if (missionStatus) {
      missionStatus.className = "mission-feedback";
      missionStatus.textContent = `Belum pas nih. Petunjuk: ${mission.tip}`;
    }
  };

  const run = () => {
    const started = performance.now();
    setStatus("running", "Lagi jalanin kode…");
    runButton.disabled = true;
    try {
      const ast = new Parser(new Lexer(editor.value).tokenize()).program();
      const result = new Runtime().run(ast);
      output.textContent = result || "(Kode beres, tapi belom ada bacot/bilang/ucap.)";
      output.classList.remove("output-error");
      output.classList.add("output-ok");
      setStatus("success", "Kode beres dijalanin.", `${Math.max(1, Math.round(performance.now() - started))} ms`);
      updatePythonView();
      checkActiveMission(result);
    } catch (error) {
      output.textContent = `Kaga jalan: ${error.message}`;
      output.classList.remove("output-ok");
      output.classList.add("output-error");
      setStatus("error", "Ada yang perlu dibenerin.");
    } finally {
      runButton.disabled = false;
    }
  };

  // Output / Python tabs
  const paneTabs = document.querySelectorAll("[data-pane-tab]");
  paneTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.paneTab;
      paneTabs.forEach((t) => {
        const selected = t.dataset.paneTab === target;
        t.classList.toggle("active", selected);
        t.setAttribute("aria-selected", String(selected));
      });
      if (output && pythonView) {
        output.hidden = target !== "output";
        pythonView.hidden = target !== "python";
      }
      if (target === "python") updatePythonView();
    });
  });

  editor.value = defaultSource;
  const shared = new URL(window.location.href).searchParams.get("pykasi");
  if (shared) {
    try {
      editor.value = decodeURIComponent(escape(atob(shared)));
    } catch {
      /* query invalid, keep default */
    }
  }
  renderMissions();
  highlight();
  run();

  editor.addEventListener("input", highlight);
  editor.addEventListener("click", cursor);
  editor.addEventListener("keyup", cursor);
  editor.addEventListener("scroll", () => {
    const pre = document.querySelector("#highlighting");
    if (pre) {
      pre.scrollTop = editor.scrollTop;
      pre.scrollLeft = editor.scrollLeft;
    }
  });
  editor.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      run();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      editor.setRangeText("    ", editor.selectionStart, editor.selectionEnd, "end");
      highlight();
    }
  });
  runButton.addEventListener("click", run);
  resetButton.addEventListener("click", () => {
    activeMissionId = null;
    if (missionStatus) {
      missionStatus.className = "mission-feedback";
      missionStatus.textContent = "Pilih misi di bawah buat latihan bertahap dari Level 1 sampai 5.";
    }
    renderMissions();
    editor.value = defaultSource;
    highlight();
    run();
  });
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      output.textContent = "Output dibersihin. Gas kode baru, bre.";
      output.className = "output-muted";
      setStatus("", "Siap jalanin kode.");
    });
  }
  shareButton.addEventListener("click", async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("pykasi", btoa(unescape(encodeURIComponent(editor.value))));
    url.hash = "playground";
    try {
      await navigator.clipboard.writeText(url.toString());
      shareButton.textContent = "Link kesalin!";
      setTimeout(() => {
        shareButton.textContent = "Bagikan ↗";
      }, 1600);
    } catch {
      output.textContent = "Link siap di address bar—salin aja, bre.";
    }
  });
  document.querySelectorAll("[data-template]").forEach((button) =>
    button.addEventListener("click", () => {
      activeMissionId = null;
      if (templates[button.dataset.template]) {
        editor.value = templates[button.dataset.template];
        highlight();
        run();
        editor.focus();
      }
      renderMissions();
    }),
  );

  window.PyKasiPlayground = { Lexer, Parser, Runtime, toPython, templates, missions };
})();
