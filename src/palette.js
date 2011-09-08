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

const Gtk = imports.gi.Gtk;

Palette = new GType(_Palette = {
    parent:Gtk.HButtonBox.type,
    name: "Palette",

    class_init: function(klass, prototype) {
        prototype.populateFromColorIndices = _Palette.populateFromColorIndices;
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
        button = new Gtk.Button();
        button.set_label("unknown");
        this.pack_start(button, true, true);

        // add new ones with color (one for each color in the puzzle)
        for(color in colorIndices) {
            button = new Gtk.Button();
            button.set_label(color);
            this.pack_start(button, true, true);
            this.show_all();
        }
    }
});
