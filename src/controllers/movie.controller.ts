import { NextFunction, Request, Response } from "express";
import Movie from "../models/movie.model";
import { ApiError } from "../utils/apiError.utils";
import { removeFile, upload } from "../utils/cloudinary.utils";
import { getPagination } from "../utils/getPagination.util";

const folder = "/posters";
export const getAllMovies = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      query,
      order = "DESC",
      sortBy = "createdAt",
      limit = 10,
      page = 1,
    } = req.query;
    const perPage = Number(limit);
    const currentPage = Number(page);
    const skip = perPage * (currentPage - 1);

    const filter: Record<string, any> = {};
    if (query) {
      filter.$or = [
        {
          title: {
            $regex: query,
            $options: "i",
          },
          description: {
            $regex: query,
            $options: "i",
          },
        },
      ];
    }

    const movies = await Movie.find(filter)
      .limit(perPage)
      .skip(skip)
      .sort({ [sortBy as string]: order === "DESC" ? -1 : 1 });

    const total_count = await Movie.countDocuments(filter);

    res.status(200).json({
      message: "Movies fetched successfully",
      data: {
        movies,
        pagination: getPagination(total_count, perPage, currentPage),
      },
      success: true,
      status: "success",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getMovieById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);

    if (!movie) {
      throw new ApiError("movie with this id is not found", 404);
    }

    res.status(200).json({
      message: "Movie fetch",
      data: movie,
      success: true,
      status: "success",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const createMovie = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, description, duration, language, releaseDate } = req.body;
    const poster = req.file;

    if (!title || !description || !duration || !language || !releaseDate) {
      throw new ApiError("all fields are required", 400);
    }
    const oldMovie = await Movie.findOne({ title });
    if (oldMovie) {
      throw new ApiError("Movie with this name is already exists", 409);
    }

    const movie = new Movie({
      title,
      description,
      duration,
      language,
      releaseDate,
    });

    if (poster) {
      const { path, public_id } = await upload(poster, folder);
      movie.poster = {
        path,
        public_id,
      };
    }

    await movie.save();

    res.status(201).json({
      message: "movie created successfully",
      data: movie,
      status: "success",
      success: true,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const updateMovie = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { title, description, duration, language, releaseDate } = req.body;
    const file = req.file;

    const movie = await Movie.findOne({ _id: id });
    if (!movie) {
      throw new ApiError("Movie not found with given id", 404);
    }

    if (title) movie.title = title;
    if (description) movie.description = description;
    if (duration) movie.duration = duration;
    if (language) movie.language = language;
    if (releaseDate) movie.releaseDate = releaseDate;

    if (file) {
      if (movie.poster?.public_id) {
        await removeFile(movie.poster.public_id);
      }

      const { path, public_id } = await upload(file, folder);
      movie.poster = {
        path,
        public_id,
      };
    }

    await movie.save();

    res.status(200).json({
      message: "movie updated successfully",
      data: movie,
      success: true,
      status: "success",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const deleteMovie = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const file = req.file;

    const movie = await Movie.findOne({ _id: id });

    if (!movie) {
      throw new ApiError("movie not found with that id", 404);
    }

    if (movie.poster?.public_id) {
      await removeFile(movie.poster.public_id);
    }

    await movie.deleteOne();

    res.status(200).json({
      message: "movie deleted successfully",
      data: null,
      success: true,
      status: "success",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
