ChangeLog:
	if [ -d $(top_srcdir)/.bzr ]; then \
		bzr log --short > $@; \
	fi

dist: ChangeLog

.PHONY: ChangeLog
