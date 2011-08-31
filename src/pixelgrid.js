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

const Cairo = imports.cairo;
const Gdk = imports.gi.Gdk;
const Gtk = imports.gi.Gtk;
const Lang = imports.lang;

PixelGrid = new GType(_PixelGrid = {
    parent: Gtk.DrawingArea.type,
    name: "PixelGrid",

    class_init: function(klass, prototype) {
        prototype._draw = _PixelGrid._draw;
        prototype.setData = _PixelGrid.setData;
        prototype._onButtonPress = _PixelGrid._onButtonPress;
    },

    init: function() {
        this.add_events(Gdk.EventMask.BUTTON_PRESS_MASK);

        this.signal.expose_event.connect(Lang.bind(this, this._draw));
        this.signal.button_press_event.connect(Lang.bind(this,
                                                 this._onButtonPress));
    },

    setData: function(data) {
        this.data = data;

        this.numRows = this.data.length;
        this.numColumns = this.data[0].length;
    },

    _draw: function(drawingArea) {
        var cairoContext = new Cairo.Context.from_drawable(drawingArea.window);

        var size = drawingArea.window.get_size();
        cairoContext.scale(size.width / this.numColumns,
                           size.height / this.numRows);

        for(var i = 0; i < this.numRows; ++i) {
            for(var j = 0; j < this.numColumns; ++j) {
                var color = this.data[i][j];
                var r = ((color >> 24) & 0xff) / 255.0;
                var g = ((color >> 16) & 0xff) / 255.0;
                var b = ((color >> 8) & 0xff) / 255.0;

                cairoContext.set_source_rgb(r, g, b);
                cairoContext.rectangle(j, i, 1, 1);
                cairoContext.fill();
            }
        }

        cairoContext.set_source_rgb(0.0, 0.0, 0.0);

        // TODO: change the scale to use integer boundaries for line
        // drawing
        for(var i = 0; i < this.numRows + 1; ++i) {
            cairoContext.line_width = 1.0;
            if(i % 5 == 0)
                cairoContext.line_width = 3.0;
            if(i == 0 || i == this.numRows)
                cairoContext.line_width = 6.0;

            cairoContext.move_to(0, i);
            cairoContext.line_to(this.numColumns, i);
            cairoContext.save();
            cairoContext.scale(this.numColumns / size.width,
                               this.numColumns / size.height);
            cairoContext.stroke();
            cairoContext.restore();
        }

        for(i = 0; i < this.numColumns + 1; ++i) {
            cairoContext.line_width = 1.0;
            if(i % 5 == 0)
                cairoContext.line_width = 2.0;
            if(i == 0 || i == this.numColumns)
                cairoContext.line_width = 4.0;

            cairoContext.move_to(i, 0);
            cairoContext.line_to(i, this.numRows);
            cairoContext.save();
            cairoContext.scale(this.numRows / size.width,
                               this.numRows / size.height);
            cairoContext.stroke();
            cairoContext.restore();
        }

        return false;
    },

    _onButtonPress: function(widget, event) {
        event = event.button;

        var widgetSize = this.window.get_size();

        row = Math.floor(event.y * this.data.length / widgetSize.height);
        column = Math.floor(event.x * this.data[0].length / widgetSize.width);

        return false;
    }
});
