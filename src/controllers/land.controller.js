"use strict";
const { Land } = require("../models");

const getAll = async (req, res, next) => {
  try {
    const lands = await Land.findAll({ order: [["name", "ASC"]] });
    res.json({ success: true, data: lands });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const land = await Land.findByPk(req.params.id);
    if (!land)
      return res
        .status(404)
        .json({ success: false, message: "Land not found" });
    res.json({ success: true, data: land });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const land = await Land.create(req.body);
    res.status(201).json({ success: true, data: land });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const land = await Land.findByPk(req.params.id);
    if (!land)
      return res
        .status(404)
        .json({ success: false, message: "Land not found" });
    await land.update(req.body);
    res.json({ success: true, data: land });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const land = await Land.findByPk(req.params.id);
    if (!land)
      return res
        .status(404)
        .json({ success: false, message: "Land not found" });
    await land.destroy();
    res.json({ success: true, message: "Land deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
