"use strict";
const path = require("path");
const XLSX = require("xlsx");

module.exports = {
  up: async (queryInterface) => {
    // Read data from Excel
    const filePath = path.join(__dirname, "../data/tickets-prueba.xlsx");
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    const now = new Date();

    // --- SUPPLIERS ---
    const supplierMap = {};
    const uniqueSuppliers = [
      ...new Map(rows.map((r) => [r["supplier.code"], r])).values(),
    ];
    for (const row of uniqueSuppliers) {
      const [result] = await queryInterface.sequelize.query(
        `INSERT INTO suppliers (code, name, "createdAt", "updatedAt")
         VALUES (:code, :name, :now, :now)
         ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        {
          replacements: {
            code: row["supplier.code"],
            name: row["supplier.name"],
            now,
          },
        },
      );
      supplierMap[row["supplier.code"]] = result[0].id;
    }

    // --- LANDS ---
    const landMap = {};
    const uniqueLands = [
      ...new Map(rows.map((r) => [r["land.code"], r])).values(),
    ];
    for (const row of uniqueLands) {
      const [result] = await queryInterface.sequelize.query(
        `INSERT INTO lands (code, name, "createdAt", "updatedAt")
         VALUES (:code, :name, :now, :now)
         ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        {
          replacements: { code: row["land.code"], name: row["land.name"], now },
        },
      );
      landMap[row["land.code"]] = result[0].id;
    }

    // --- PRODUCTS ---
    const productMap = {};
    const uniqueProducts = [
      ...new Map(rows.map((r) => [r["product.code"], r])).values(),
    ];
    for (const row of uniqueProducts) {
      const [result] = await queryInterface.sequelize.query(
        `INSERT INTO products (code, name, "createdAt", "updatedAt")
         VALUES (:code, :name, :now, :now)
         ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        {
          replacements: {
            code: row["product.code"],
            name: row["product.name"],
            now,
          },
        },
      );
      productMap[row["product.code"]] = result[0].id;
    }

    // --- TICKETS ---
    const ticketMap = {};
    const uniqueTickets = [
      ...new Map(rows.map((r) => [r["ticket.code"], r])).values(),
    ];
    for (const row of uniqueTickets) {
      // Parsear fecha desde número Excel o string
      let date;
      if (typeof row["date"] === "number") {
        date = new Date(Math.round((row["date"] - 25569) * 86400 * 1000));
      } else {
        date = new Date(row["date"]);
      }
      const dateStr = date.toISOString().split("T")[0];

      const [result] = await queryInterface.sequelize.query(
        `INSERT INTO tickets (code, date, "supplierId", "landId", "createdAt", "updatedAt")
         VALUES (:code, :date, :supplierId, :landId, :now, :now)
         ON CONFLICT (code) DO NOTHING
         RETURNING id`,
        {
          replacements: {
            code: String(row["ticket.code"]),
            date: dateStr,
            supplierId: supplierMap[row["supplier.code"]],
            landId: landMap[row["land.code"]],
            now,
          },
        },
      );
      if (result.length > 0) {
        ticketMap[row["ticket.code"]] = result[0].id;
      } else {
        // Si ya existía, buscarlo
        const [existing] = await queryInterface.sequelize.query(
          `SELECT id FROM tickets WHERE code = :code`,
          { replacements: { code: String(row["ticket.code"]) } },
        );
        ticketMap[row["ticket.code"]] = existing[0].id;
      }
    }

    // --- TICKET ITEMS ---
    for (const row of rows) {
      await queryInterface.sequelize.query(
        `INSERT INTO ticket_items ("ticketId", "productId", total_qty, price, total, "createdAt", "updatedAt")
         VALUES (:ticketId, :productId, :total_qty, :price, :total, :now, :now)`,
        {
          replacements: {
            ticketId: ticketMap[row["ticket.code"]],
            productId: productMap[row["product.code"]],
            total_qty: row["total_qty"],
            price: row["price"],
            total: row["total"],
            now,
          },
        },
      );
    }

    console.log("✅ Seed completado exitosamente");
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete("ticket_items", null, {});
    await queryInterface.bulkDelete("tickets", null, {});
    await queryInterface.bulkDelete("products", null, {});
    await queryInterface.bulkDelete("lands", null, {});
    await queryInterface.bulkDelete("suppliers", null, {});
  },
};
