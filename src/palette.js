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
const Cairo = imports.cairo;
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

    populateFromColorIndices: function(colorIndices, backgroundColor) {
        // Remove existing children
        this.foreach(
            function(child) {
                child.get_parent().remove(child);
            }
        );

        // add button for "unknown" pixel color
        this._addButton(this._NO_COLOR);
        this._addButton(backgroundColor);

        // add new ones with color (one for each color in the puzzle)
        for(color in colorIndices) {
            if(color == backgroundColor)
                continue;

            this._addButton(color);
        }

        this.show_all();
    },

    _addButton: function(color) {
        button = new PaletteButton();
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

    _NO_COLOR: 0,
    _UNKNOWN_PIXEL_COLOR: 0x7f7f7fff,

    __color: null,
    _drawingArea: null,

    class_init: function(klass, prototype) {
        prototype._NO_COLOR = _PaletteButton._NO_COLOR;
        prototype._UNKNOWN_PIXEL_COLOR = _PaletteButton._UNKNOWN_PIXEL_COLOR;

        prototype._color = _PaletteButton.__color;
        prototype._drawingArea = _PaletteButton.__drawingArea;

        prototype.getColor = _PaletteButton.getColor;
        prototype.setColor = _PaletteButton.setColor;
        prototype._drawColor = _PaletteButton._drawColor;
    },

    init: function() {
    },

    getColor: function() {
        return this.__color;
    },

    setColor: function(value) {
        this.__color = value;

        this._drawingArea = new Gtk.DrawingArea();
        this._drawingArea.set_size_request(32, 16);
        this._drawingArea.signal.expose_event.connect(Lang.bind(this, this._drawColor));

        this.set_image(this._drawingArea);
    },

    _drawColor: function() {
        var cairoContext = new Cairo.Context.from_drawable(this._drawingArea.window);

        var size = this._drawingArea.window.get_size();
        color = this.__color;
        if (color == this._NO_COLOR)
            color = this._UNKNOWN_PIXEL_COLOR;

        var r = ((color >> 24) & 0xff) / 255.0;
        var g = ((color >> 16) & 0xff) / 255.0;
        var b = ((color >> 8) & 0xff) / 255.0;

        cairoContext.set_source_rgb(r, g, b);
        cairoContext.rectangle(0, 0, size.width, size.height);
        cairoContext.fill();

        cairoContext.set_source_rgb(0.0, 0.0, 0.0);
        cairoContext.rectangle(0, 0, size.width, size.height);
        cairoContext.stroke();

        return false;
    }
});
