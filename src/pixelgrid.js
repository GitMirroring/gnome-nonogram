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
const Gtk = imports.gi.Gtk;

PixelGrid = new GType({
    parent: Gtk.DrawingArea.type,
    name: "PixelGrid",
    init: function() {
        this.draw = function(drawingArea) {
            var cairoContext = new Cairo.Context.from_drawable(drawingArea.window);

            cairoContext.set_source_rgba(0.0, 1.0, 1.0, 0.5);
            cairoContext.rectangle(0, 0, 100, 100);
            cairoContext.fill();

            return false;
        }

        this.signal.expose_event.connect(this.draw);
    }
});
