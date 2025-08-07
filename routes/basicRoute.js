const express = require('express');
const router = express.Router();
const User = require('../models/mymodel');
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// Show all employees
module.exports = function (nav) {
    router.get('/', async (req, res) => {
        const emps = await User.find();
        res.render("index", {
            title: "Register your employee",
            data: emps,
            nav
        });
    });

    // Show add form
    router.get('/form', (req, res) => {
        res.render("addstud", {
            title: "form",
            nav
        });
    });

    // Add new employee
    router.post('/add', async (req, res) => {
        const newEMP = new User(req.body);
        await newEMP.save();
        res.redirect('/basic');
    });

    // Show edit form
    router.get('/edit/:id', async (req, res) => {
        const employee = await User.findById(req.params.id);
        res.render('edit', {
            title: "Edit employee",
            data: employee,
            id: employee._id,
            nav
        });
    });

    // Update employee
    router.put('/update/:id', async (req, res) => {
        await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.redirect('/basic');
    });

    // Delete employee
    router.delete('/delete/:id', async (req, res) => {
        await User.findByIdAndDelete(req.params.id);
        res.redirect('/basic');
    });
    return router;
};
