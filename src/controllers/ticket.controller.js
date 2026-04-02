"use strict";
const { Ticket, TicketItem, Supplier, Land, Product } = require("../models");

const getAll = async (req, res, next) => {
  try {
    const { supplierId, landId, date } = req.query;
    const where = {};
    if (supplierId) where.supplierId = supplierId;
    if (landId) where.landId = landId;
    if (date) where.date = date;

    const tickets = await Ticket.findAll({
      where,
      include: [
        { model: Supplier, as: "supplier" },
        { model: Land, as: "land" },
        {
          model: TicketItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],
      order: [["date", "DESC"]],
    });
    res.json({ success: true, data: tickets });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        { model: Supplier, as: "supplier" },
        { model: Land, as: "land" },
        {
          model: TicketItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],
    });
    if (!ticket)
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });
    res.json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const { code, date, supplierId, landId, items } = req.body;
    const ticket = await Ticket.create(
      { code, date, supplierId, landId, items },
      { include: [{ model: TicketItem, as: "items" }] },
    );
    res.status(201).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket)
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });
    const { code, date, supplierId, landId } = req.body;
    await ticket.update({ code, date, supplierId, landId });
    res.json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket)
      return res
        .status(404)
        .json({ success: false, message: "Ticket not found" });
    await ticket.destroy(); // items se eliminan en cascada
    res.json({ success: true, message: "Ticket deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
