#
# Copyright (C) 2011 Sunil Mohan Adapa <sunil@medhas.org>.
# Copyright (C) 2011 O S K Chaitanya <osk@medhas.org>.
#
# Author: Sunil Mohan Adapa <sunil@medhas.org>
#         O S K Chaitanya <osk@medhas.org>
#
# This file is part of GNOME Nonogram.
#
# GNOME Nonogram is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# GNOME Nonogram is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with GNOME Nonogram. If not, see <http://www.gnu.org/licenses/>.
#

NULL =

SUBDIRS = \
	seed \
	$(NULL)

bindir = $(exec_prefix)/games
bin_SCRIPTS = \
	gnome-nonogram \
	$(NULL)

pkgdatadir = $(datadir)/games/$(PACKAGE)
gnome_nonogramdir = $(pkgdatadir)

EXTRA_DIST = \
	config.js.in \
	gnome-nonogram.in \
	$(NULL)

dist_gnome_nonogram_DATA = \
	cluetable.js \
	dashboardwidget.js \
	gamewidget.js \
	main.js \
	mainwindow.js \
	palette.js \
	pixelgrid.js \
	utils.js \
	$(NULL)

gnome_nonogram_DATA = \
	config.js \
	$(NULL)

GENERATED_FILES = \
	config.js \
	gnome-nonogram \
	$(NULL)

$(GENERATED_FILES):: % : %.in Makefile
	$(AM_V_GEN) $(SED) \
		-e "s|%datadir%|$(datadir)|g" \
		-e "s|%pkgdatadir%|$(pkgdatadir)|g" \
		-e "s|%pkglibdir%|$(pkglibdir)|g" \
		-e "s|%VERSION%|$(VERSION)|g" \
		-e "s|%GENERATED_FILE_WARNING%.*$$|Generated from $<, DO NOT EDIT|g" $< > $@

CLEANFILES = \
	$(GENERATED_FILES) \
	$(NULL)
