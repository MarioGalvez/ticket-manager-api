"use strict";
const { Op } = require("sequelize");
const { Ticket, TicketItem, Supplier, Land, Product } = require("../models");

const getWeeklyReport = async (req, res, next) => {
  try {
    const { week, year } = req.query;
    if (!week || !year) {
      return res
        .status(400)
        .json({ success: false, message: "week and year are required" });
    }

    // Calcular rango de fechas de la semana ISO
    const jan4 = new Date(year, 0, 4); // El 4 de enero siempre está en la semana 1
    const startOfWeek1 = new Date(jan4);
    startOfWeek1.setDate(jan4.getDate() - ((jan4.getDay() + 6) % 7)); // Lunes de semana 1

    const startDate = new Date(startOfWeek1);
    startDate.setDate(startOfWeek1.getDate() + (week - 1) * 7);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);

    // Traer todos los tickets de esa semana con sus items
    const tickets = await Ticket.findAll({
      where: { date: { [Op.between]: [startDate, endDate] } },
      include: [
        { model: Supplier, as: "supplier" },
        { model: Land, as: "land" },
        {
          model: TicketItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],
      order: [["date", "ASC"]],
    });

    // Agrupar por supplier
    const bySupplier = {};
    for (const ticket of tickets) {
      const supplierId = ticket.supplier.id;
      if (!bySupplier[supplierId]) {
        bySupplier[supplierId] = {
          supplier: {
            id: ticket.supplier.id,
            code: ticket.supplier.code,
            name: ticket.supplier.name,
          },
          tickets: [],
          totalAmount: 0,
        };
      }

      const ticketTotal = ticket.items.reduce(
        (sum, item) => sum + parseFloat(item.total),
        0,
      );

      bySupplier[supplierId].tickets.push({
        id: ticket.id,
        code: ticket.code,
        date: ticket.date,
        land: ticket.land.name,
        items: ticket.items.map((item) => ({
          product: item.product.name,
          total_qty: item.total_qty,
          price: item.price,
          total: item.total,
        })),
        ticketTotal,
      });

      bySupplier[supplierId].totalAmount += ticketTotal;
    }

    res.json({
      success: true,
      data: {
        week: Number(week),
        year: Number(year),
        startDate,
        endDate,
        suppliers: Object.values(bySupplier),
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getWeeklyReport };
