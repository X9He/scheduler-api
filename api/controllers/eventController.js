'use strict';

let mongoose = require('mongoose'), Events = mongoose.model('Event');

exports.list_all_events = async function(req, res) {
  try {
    res.json(await Events.find({}));
  } catch (err) {
    res.send(err);
  }
};


exports.create_a_event = async function(req, res) {
  try {
    res.json(await new Events(req.body).save());
  } catch (err) {
    res.send(err);
  }
};


exports.read_a_event = async function(req, res) {
  try {
    res.json(await Events.findById(req.params.eventId));
  } catch (err) {
    res.send(err);
  }
};


exports.update_a_event = async function(req, res) {
  try {
    res.json(await Events.findOneAndUpdate({_id: req.params.eventId}, req.body, {returnDocument: 'after'}));
  } catch (err) {
    res.send(err);
  }
};


exports.delete_a_event = async function(req, res) {
  try {
    await Events.deleteOne({_id: req.params.eventId});
    res.json({ message: 'schedule successfully deleted' });
  } catch (err) {
    res.send(err);
  }
};
