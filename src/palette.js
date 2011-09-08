/*
* Copyright (C) 2011 Sunil Mohan Adapa <sunil@medhas.org>.
* Copyright (C) 2011 O S K Chaitanya <osk@medhas.com>.
*
* Author: Sunil Mohan Adapa <sunil@medhas.org>
*         O S K Chaitanya <osk@medhas.org>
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

const Lang = imports.lang;
const GObject = imports.gi.GObject;
const Gtk = imports.gi.Gtk;

Palette = new GType(_Palette = {
    parent:Gtk.HButtonBox.type,
    name: "Palette",

    class_init: function(klass, prototype) {
        prototype.populateFromColorIndices = _Palette.populateFromColorIndices;
        prototype._onButtonClicked = _Palette._onButtonClicked;
    },

    init: function() {
    },

    populateFromColorIndices: function(colorIndices) {
        // Remove existing children
        this.foreach(
            function(child) {
                child.get_parent().remove(child);
            }
        );

        // add button for "unknown" pixel color
        button = new PaletteButton();
        button.set_label("unknown");
        button.color = 0x7f7f7fff;
        button.signal.clicked.connect(Lang.bind(this, this._onButtonClicked));
        this.pack_start(button, true, true);

        // add new ones with color (one for each color in the puzzle)
        for(color in colorIndices) {
            button = new PaletteButton();
            button.set_label(color);
            button.color = parseInt(color);
            button.signal.clicked.connect(Lang.bind(this, this._onButtonClicked));
            this.pack_start(button, true, true);
            this.show_all();
        }
    },

    _onButtonClicked: function(button) {
        print("color clicked: " + button.color.toString(16))
    }
});

PaletteButton = new GType(_PaletteButton = {
    parent: Gtk.Button.type,
    name: "PaletteButton",
    properties: [
        {
            name: "color",
            type: GObject.TYPE_UINT,
            default_value: 0xffffffff,
            minimum_value: 0xff,
            maximum_value: 0xffffffff,
            flags: GObject.ParamFlags.READABLE
                 | GObject.ParamFlags.WRITABLE
                 | GObject.ParamFlags.CONSTRUCT
        }
    ],

    __color: null,

    class_init: function(klass, prototype) {
        prototype.__color = _PaletteButton.__color;

        prototype.__defineGetter__("_color", _PaletteButton._getColor);
        prototype.__defineSetter__("_color", _PaletteButton._setColor);
        prototype.__defineGetter__("color", _PaletteButton._getColor);
        prototype.__defineSetter__("color", _PaletteButton._setColor);
    },

    init: function() {
    },

    _getColor: function() {
        return this.__color;
    },

    _setColor: function(value) {
        this.__color = value;
    }
});
