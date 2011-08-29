#!/usr/bin/env seed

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

const GdkPixbuf = imports.gi.GdkPixbuf;
const Gtk = imports.gi.Gtk;
const GtkBuilder = imports.gtkbuilder;

const Config = imports.config;
const LabelTable = imports.labeltable;
const PixelGrid = imports.pixelgrid;

var signalHandlers = {
    quit: Gtk.main_quit,
    about: about
};

var aboutDialog;

function main() {
    Gtk.init(Seed.argv);

    var builder = new Gtk.Builder();
    builder.add_from_file(imports.config.datadir + "/main-window.ui");
    builder.connect_signals(signalHandlers);

    var window = builder.get_object("main_window");
    aboutDialog = builder.get_object("aboutdialog");
    aboutDialog.version = Config.version;

    try {
        var pixbuf = new GdkPixbuf.Pixbuf.from_file(imports.config.datadir +
                             "/puzzles/gnu-alternative.pbm");
        print("height = " + pixbuf.height + ", width = " + pixbuf.width);
    } catch (ex) {
        print("Exception in loading image: " + ex.message);
    }

    window.show_all();

    Gtk.main();
}

function about() {
    aboutDialog.run();
    aboutDialog.hide();
}

main();
