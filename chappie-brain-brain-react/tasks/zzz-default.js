'use strict';

// deps
var gulp = require('gulp');
var gutil = require('gulp-util');

//
//  DEFAULT TASK (gulp respawner!)
//  ...spawns gulp with 'develop' task as real 'default'
//
gulp.task('default', gulp.series('respawn'));

