'use strict';

// deps
var gulp = require('gulp');

//
// BUILD:DEV task
//
gulp.task('build:dev', gulp.series(
	'clear:terminal',
	'clean',
	'copy:dependencies',
	gulp.parallel(
		'css:dev',
		'js:dev',
		'copy'
	),
	'browser:serve',
	'watch'
));

//
// BUILD:PROD task
//
gulp.task('build:prod', gulp.series(
	'clean',
	'copy:dependencies',
	gulp.parallel(
		'css:prod',
		'js:prod',
		'copy'
	)
));

//
// BUILD task
//
gulp.task('build', gulp.series('build:prod'));

