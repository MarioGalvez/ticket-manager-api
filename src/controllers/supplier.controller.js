"use strict";
const { Supplier } = require("../models");

const getAll = async (req, res, next) => {
  try {
    const suppliers = await Supplier.findAll({ order: [["name", "ASC"]] });
    res.json({ success: true, data: suppliers });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier)
      return res
        .status(404)
        .json({ success: false, message: "Supplier not found" });
    res.json({ success: true, data: supplier });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const supplier = await Supplier.create(req.body);
    res.status(201).json({ success: true, data: supplier });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier)
      return res
        .status(404)
        .json({ success: false, message: "Supplier not found" });
    await supplier.update(req.body);
    res.json({ success: true, data: supplier });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier)
      return res
        .status(404)
        .json({ success: false, message: "Supplier not found" });
    await supplier.destroy();
    res.json({ success: true, message: "Supplier deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
