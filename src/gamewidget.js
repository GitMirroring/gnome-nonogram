/*
* Copyright (C) 2011 Sunil Mohan Adapa <sunil@medhas.org>.
* Copyright (C) 2011 O S K Chaitanya <oskchaitanya@gmail.com>.
*
* Author: Sunil Mohan Adapa <sunil@medhas.org>
*         O S K Chaitanya <oskchaitanya@gmail.com>
*
* This file is part of GNOME Nonogram.
*
* GNOME Nonogram is free software: you can redistribute it and/or modify
* it under the terms of the GNU General Public License as published by
* the Free Software Foundation, either version 3 of the License, or
* (at your option) any later version.
*
* GNOME Nonogram is distributed in the hope that it will be useful,
* but WITHOUT ANY WARRANTY; without even the implied warranty of
* MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
* GNU General Public License for more details.
*
* You should have received a copy of the GNU General Public License
* along with GNOME Nonogram. If not, see <http://www.gnu.org/licenses/>.
*/

const GObject = imports.gi.GObject;
const GdkPixbuf = imports.gi.GdkPixbuf;
const Gtk = imports.gi.Gtk;

imports.nonogramio.hello();

GameWidget = new GType(_GameWidget = {
    parent: Gtk.Table.type,
    name: "GameWidget",
    properties: [
        {
            name: "puzzle_file",
            type: GObject.TYPE_STRING,
            default_value: null,
            flags: GObject.ParamFlags.READABLE
                 | GObject.ParamFlags.WRITABLE
                 | GObject.ParamFlags.CONSTRUCT
        }
    ],

    class_init: function(klass, prototype) {
        prototype.__defineGetter__("_puzzle_file", _GameWidget.getPuzzleFile);
        prototype.__defineSetter__("_puzzle_file", _GameWidget.setPuzzleFile);

        prototype.__defineGetter__("puzzle_file", _GameWidget.getPuzzleFile);
        prototype.__defineSetter__("puzzle_file", _GameWidget.setPuzzleFile);
    },

    init: function() {
    },

    getPuzzleFile: function() {
        return this.__puzzle_file;
    },

    setPuzzleFile: function(value) {
        this.__puzzle_file = value;

        try {
            var pixbuf = new GdkPixbuf.Pixbuf.from_file(this.__puzzle_file);
            print("height = " + pixbuf.height + ", width = " + pixbuf.width);
        } catch (ex) {
            print("Exception in loading image: " + ex.message);
        }
    }
});
