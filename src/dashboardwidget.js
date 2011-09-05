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

const Lang = imports.lang;
const GObject = imports.gi.GObject;
const Gio = imports.gi.Gio;
const Gtk = imports.gi.Gtk;

const Config = imports.config;
const NonogramIO = imports.nonogramio;

DashboardWidget = new GType(_DashboardWidget = {
    parent: Gtk.HPaned.type,
    name: "DashboardWidget",

    _puzzleSetsListStore: null,
    _puzzleSetsTreeView: null,

    class_init: function(klass, prototype) {
        prototype._puzzleSetsListStore = _DashboardWidget._puzzleSetsListStore;
        prototype._puzzleSetsTreeView = _DashboardWidget._puzzleSetsTreeView;

        prototype.connectSignalsAndChildren =
            _DashboardWidget.connectSignalsAndChildren;
        prototype._acquireChildren = _DashboardWidget._acquireChildren;
        prototype._onRealize = _DashboardWidget._onRealize;
        prototype._scanForPuzzleSets = _DashboardWidget._scanForPuzzleSets;
        prototype._normalizePuzzleSetName =
            _DashboardWidget._normalizePuzzleSetName;
        prototype._onPuzzleSetSelectionChanged =
            _DashboardWidget._onPuzzleSetSelectionChanged;
        prototype._scanForPuzzles =
            _DashboardWidget._scanForPuzzles;
    },

    init: function() {
        this.signal.realize.connect(Lang.bind(this, this._onRealize));
    },

    connectSignalsAndChildren: function(builder) {
        this._acquireChildren(builder);

        var puzzleSetsSelection = this._puzzleSetsTreeView.get_selection();
        puzzleSetsSelection.set_mode(Gtk.SelectionMode.BROWSE);
        puzzleSetsSelection.signal.changed.connect(
            Lang.bind(this, this._onPuzzleSetSelectionChanged));
    },

    _acquireChildren: function(builder) {
        this._puzzleSetsListStore =
            builder.get_object("puzzle_sets_liststore");
        this._puzzleSetsTreeView =
            builder.get_object("puzzle_sets_treeview");
    },

    _onRealize: function() {
        this._scanForPuzzleSets(Config.datadir + "/puzzles/");
    },

    _scanForPuzzleSets: function(directoryPath) {
        this._puzzleSetsListStore.clear();

        var directory = Gio.file_new_for_path(directoryPath);
        var attributes = Gio.FILE_ATTRIBUTE_STANDARD_DISPLAY_NAME + ","
                       + Gio.FILE_ATTRIBUTE_STANDARD_NAME + ","
                       + Gio.FILE_ATTRIBUTE_STANDARD_TYPE;
        var enumerator = directory.enumerate_children(attributes, 0);

        var rowNumber = 0;
        while (1) {
            var fileInfo = enumerator.next_file();
            if (fileInfo == null)
                break;

            var fileType = fileInfo.get_file_type();
            if (fileType != Gio.FileType.DIRECTORY)
                continue;

            var displayName = fileInfo.get_display_name();
            displayName = this._normalizePuzzleSetName(displayName);

            var newRow = this._puzzleSetsListStore.append();
            NonogramIO.list_store_set_value(this._puzzleSetsListStore,
                                            rowNumber.toString(),
                                            0,
                                            GObject.TYPE_STRING,
                                            displayName);

            var childPath = directory.resolve_relative_path(
                fileInfo.get_name()).get_path();
            NonogramIO.list_store_set_value(this._puzzleSetsListStore,
                                            rowNumber.toString(),
                                            1,
                                            GObject.TYPE_STRING,
                                            childPath);

            ++rowNumber;
        }
    },

    _normalizePuzzleSetName: function(fileName) {
        return fileName.replace(new RegExp("^__"), "");
    },

    _onPuzzleSetSelectionChanged: function(puzzleSetSelection) {
        puzzleSetSelection.selected_foreach(Lang.bind(this,
            function (model, path, iter) {
                var value = NonogramIO.list_store_get_value(
                    this._puzzleSetsListStore, path.to_string(), 1);
                print(value);
            })
        );
    },

    _scanForPuzzles: function() {
    }
});
