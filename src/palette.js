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

    signals: [
        {
            name: "color_selected",
            parameters: [GObject.TYPE_UINT]
        }
    ],

    _NO_COLOR: 0,

    class_init: function(klass, prototype) {
        prototype._NO_COLOR = _Palette._NO_COLOR;

        prototype.populateFromColorIndices = _Palette.populateFromColorIndices;
        prototype._addButton = _Palette._addButton;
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
        this._addButton(this._NO_COLOR);

        // add new ones with color (one for each color in the puzzle)
        for(color in colorIndices) {
            this._addButton(color);
        }

        this.show_all();
    },

    _addButton: function(color) {
        button = new PaletteButton();
        button.set_label(color);
        button.setColor(parseInt(color));
        button.signal.clicked.connect(Lang.bind(this, this._onButtonClicked));
        this.pack_start(button, true, true);
    },

    _onButtonClicked: function(button) {
        this.signal.color_selected.emit(button.getColor());
    }
});

// TODO: See if we can make a property called "color" with a setter and getter.
//       Attempting to do this has caused mysterious crashes at the moment.
PaletteButton = new GType(_PaletteButton = {
    parent: Gtk.Button.type,
    name: "PaletteButton",

    __color: null,

    class_init: function(klass, prototype) {
        prototype._color = _PaletteButton.__color;

        prototype.getColor = _PaletteButton.getColor;
        prototype.setColor = _PaletteButton.setColor;
    },

    init: function() {
    },

    getColor: function() {
        return this.__color;
    },

    setColor: function(value) {
        this.__color = value;
    }
});
